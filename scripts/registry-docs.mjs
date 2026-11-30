// Builds public/llms.txt, public/llms-full.txt and public/catalog.json for scripts/build-registry.mjs, from the same source files.
//
// Per item it reads: the use-when line (line 1 of the item's main file, `/** <What>. Use when <situation>. */`),
// the exports, every top-level `type X = ...` block and exported function signature (verbatim), the cva variants,
// and the first <Snippet code={`...`} /> inside the item's <Section name="<file name>"> in the gallery.
// Nothing is rewritten by hand, so the files cannot drift from the code.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

const GALLERIES = ['src/gallery', 'src/boilerplate/gallery']
const REPO = 'https://github.com/khoj-labs/m3-web'
const USE_WHEN = /^\/\*\* (.+? Use when .+?) \*\/$/
const FOLDER_ORDER = ['common', 'layouts', 'pages', 'config', 'utils']

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const stem = (file) => path.basename(file).replace(/\.tsx?$/, '')
const isHelper = (file) => /\.(types|variants)\.tsx?$/.test(file)

// ── A small scanner: skips strings, template literals and comments while matching brackets ──
const OPEN = { '(': ')', '[': ']', '{': '}' }

/** Index just past the string/comment starting at i, or i when there is none. */
function skip(src, i) {
  const c = src[i]
  if (c === '/' && src[i + 1] === '/') return src.indexOf('\n', i) === -1 ? src.length : src.indexOf('\n', i)
  if (c === '/' && src[i + 1] === '*') return src.indexOf('*/', i + 2) + 2
  if (c === '"' || c === "'") {
    let j = i + 1
    while (j < src.length && src[j] !== c) j += src[j] === '\\' ? 2 : 1
    return j + 1
  }
  if (c === '`') {
    let j = i + 1
    while (j < src.length && src[j] !== '`') {
      if (src[j] === '\\') j += 2
      else if (src[j] === '$' && src[j + 1] === '{') j = close(src, j + 1) + 1
      else j++
    }
    return j + 1
  }
  return i
}

/** Index of the bracket closing the one at `open`. */
function close(src, open) {
  const stack = []
  for (let i = open; i < src.length; i++) {
    const after = skip(src, i)
    if (after !== i) { i = after - 1; continue }
    if (OPEN[src[i]]) stack.push(OPEN[src[i]])
    else if (src[i] === stack.at(-1) && (stack.pop(), stack.length === 0)) return i
  }
  return src.length
}

/** End of a `type X = ...` statement that starts its body at `from`. */
function typeEnd(src, from) {
  for (let i = from; i < src.length; i++) {
    const after = skip(src, i)
    if (after !== i) { i = after - 1; continue }
    if (OPEN[src[i]]) { i = close(src, i); continue }
    if (src[i] === ';') return i + 1
    if (src[i] === '\n') {
      const line = src.slice(src.lastIndexOf('\n', i - 1) + 1, i).trim()
      const next = src.slice(i + 1).match(/^\s*(\S)/)?.[1]
      if (!/[&|=,]$/.test(line) && next !== '&' && next !== '|') return i
    }
  }
  return src.length
}

// ── Extraction ──────────────────────────────────────────────────────────────────
/** Exported names of one file, as { name, type, default }. */
function exportsOf(src) {
  const out = []
  const add = (name, type = false, def = false) => {
    if (!out.some((e) => e.name === name && e.default === def)) out.push({ default: def, name, type })
  }
  for (const [, kind, name] of src.matchAll(/^export default (function|class) (\w+)/gm)) add(name, false, !!kind)
  for (const [, name] of src.matchAll(/^export default (\w+)\s*$/gm)) add(name, false, true)
  for (const [, kind, name] of src.matchAll(/^export (?:async )?(function|const|class|type|interface) (\w+)/gm)) {
    add(name, kind === 'type' || kind === 'interface')
  }
  for (const [, allType, list] of src.matchAll(/^export (type )?\{([^}]*)\}/gm)) {
    for (const raw of list.split(',').map((s) => s.trim()).filter(Boolean)) {
      const type = !!allType || raw.startsWith('type ')
      add(raw.replace(/^type /, '').split(/\s+as\s+/).pop(), type)
    }
  }
  return out
}

/** `import X, { a, type B } from "@/..."` for one file. */
function importLine(file, exps) {
  const spec = `@/${file.replace(/^src\//, '').replace(/\.tsx?$/, '')}`
  const def = exps.find((e) => e.default)
  const alsoNamed = def && exps.some((e) => !e.default && e.name === def.name)
  const named = exps.filter((e) => !e.default && e.name !== def?.name).map((e) => (e.type ? `type ${e.name}` : e.name))
  const parts = [def?.name, named.length && `{ ${named.join(', ')} }`].filter(Boolean)
  if (!parts.length) return ''
  return `import ${parts.join(', ')} from "${spec}"${alsoNamed ? ` // ${def.name} is also a named export` : ''}`
}

/** Every top-level type alias, verbatim. */
function typeBlocks(src) {
  return [...src.matchAll(/^(?:export )?type \w+(?:<[^=]*>)?\s*=/gm)].map((m) => src.slice(m.index, typeEnd(src, m.index + m[0].length)).trim())
}

/** Signatures (parameters and return type, no body) of exported functions and constructors, verbatim. */
function signatures(src, names) {
  const out = []
  for (const m of src.matchAll(/^(?:export (?:default )?)?(?:async )?function (\w+)(?:<[^(]*>)?\(|^\s+constructor\(/gm)) {
    if (m[1] && !names.has(m[1])) continue
    const paren = close(src, m.index + m[0].length - 1)
    const body = src.indexOf('{', paren)
    const ret = src.slice(paren + 1, body).trim()
    out.push(`${src.slice(m.index, paren + 1).trim()}${ret}`)
  }
  return out
}

/** Keys of an object literal at depth 1 (and their own keys at depth 2), from the `{` at `open`. */
function objectKeys(src, open) {
  const end = close(src, open), keys = []
  let depth = 0, current
  for (let i = open; i <= end; i++) {
    const after = skip(src, i)
    if (after !== i) {
      if (/^\s*:/.test(src.slice(after)) && depth <= 2) addKey(src.slice(i + 1, after - 1))
      i = after - 1
      continue
    }
    if ('{[('.includes(src[i])) depth++
    else if ('}])'.includes(src[i])) depth--
    else if (/[\w-]/.test(src[i]) && !/[\w-]/.test(src[i - 1])) {
      const word = src.slice(i).match(/^[\w-]+/)[0]
      if (/^\s*:/.test(src.slice(i + word.length)) && depth <= 2) addKey(word)
      i += word.length - 1
    }
  }
  function addKey(k) {
    if (depth === 1) keys.push((current = { name: k, options: [] }))
    else if (depth === 2 && current) current.options.push(k)
  }
  return keys
}

/** `// fabVariants: variant "primary" | "secondary" (default "primary"); size ...` per cva() call. */
function variantLines(src) {
  const out = []
  for (const m of src.matchAll(/const (\w+) = cva\(/g)) {
    const call = src.slice(m.index, close(src, m.index + m[0].length - 1))
    const v = call.search(/\bvariants:\s*\{/)
    if (v === -1) continue
    const defaults = Object.fromEntries(
      (call.match(/defaultVariants:\s*\{([^}]*)\}/)?.[1] ?? '').split(',').map((p) => p.split(':').map((s) => s.trim())).filter((p) => p[1])
    )
    const groups = objectKeys(call, call.indexOf('{', v)).map(({ name, options }) => {
      const opts = options.map((o) => (/^(true|false|\d+)$/.test(o) ? o : `"${o}"`)).join(' | ')
      const def = defaults[name] ?? defaults[`"${name}"`]
      return `${name}: ${opts}${def ? ` (default ${def})` : ''}`
    })
    out.push(`// ${m[1]}: ${groups.join('; ')}`)
  }
  return out
}

/** Value of the template literal or string at `i`, or null when it is not a static literal. */
function literal(src, i) {
  const q = src[i]
  if (q !== '`' && q !== '"') return null
  let out = ''
  for (let j = i + 1; j < src.length; j++) {
    if (src[j] === q) return out
    if (q === '`' && src[j] === '$' && src[j + 1] === '{') return null
    if (src[j] === '\\') { j++; out += { n: '\n', t: '\t' }[src[j]] ?? src[j] }
    else out += src[j]
  }
  return null
}

// ── Gallery: section → example and tab (the one mapping the snippets, the catalog and the gallery share) ──
const closure = (() => {
  const memo = new Map()
  return (entry) => {
    if (memo.has(entry)) return memo.get(entry)
    const seen = new Set(), todo = [entry]
    while (todo.length) {
      const file = todo.pop()
      if (seen.has(file) || !existsSync(file)) continue
      seen.add(file)
      for (const [, spec] of readFileSync(file, 'utf8').matchAll(/from\s+["']\.\/([^"']+)["']/g)) {
        todo.push(`src/boilerplate/gallery/${spec}.tsx`)
      }
    }
    memo.set(entry, seen)
    return seen
  }
})()

/** The gallery tab a file renders in: UtilSections → utils, PageSections → page-components, else components. */
function tabOf(file) {
  if (file.startsWith('src/gallery/')) return 'components'
  if (closure('src/boilerplate/gallery/UtilSections.tsx').has(file)) return 'utils'
  if (closure('src/boilerplate/gallery/PageSections.tsx').has(file)) return 'page-components'
  return 'components'
}

/**
 * Every gallery <Section name="..."> with its first static <Snippet code={`...`} /> and its tab.
 * An item's gallery section is the one whose kebab-case name is the item name (AppShell → app-shell).
 */
export function galleryEntries() {
  const found = new Map()
  for (const dir of GALLERIES) {
    for (const f of readdirSync(dir).filter((n) => n.endsWith('.tsx'))) {
      const file = `${dir}/${f}`
      const src = readFileSync(file, 'utf8')
      let section = null
      for (const m of src.matchAll(/<Section name="([^"]+)"|<\/Section>|<Snippet code=\{?\s*/g)) {
        if (m[1]) {
          section = m[1]
          if (!found.has(section)) found.set(section, { example: undefined, name: section, tab: tabOf(file) })
        } else if (m[0] === '</Section>') section = null
        else if (section && !found.get(section).example) {
          const code = literal(src, m.index + m[0].length)
          if (code !== null) found.get(section).example = code.trim()
        }
      }
    }
  }
  return [...found.values()]
}

// ── Catalog text: the single source for llms.txt, llms-full.txt and public/catalog.json ──────────
const NOT_MUI = "Rating, SpeedDial, TransferList, Stepper, Backdrop, Paper, AppBar, List, Fab, Typography and BottomNavigation share MUI's names, not its API. There is no `sx`, no ThemeProvider, no `styled()`. For example m3's Rating takes `onValueChange(value)` and `precision`, not MUI's `onChange(event, value)`. Read an item's props before using it."

const INSTALL_NOTE = "Components land in `src/components/ui/<name>.tsx` and boilerplate in `src/boilerplate/<folder>/<File>.tsx`. The CLI also installs each item's npm packages, shadcn components and m3 dependencies. The files are yours to edit."

const installSteps = (site) => [
  "A shadcn app on Base UI. New one: `npx shadcn create -t vite -b base -p nova -n my-app`.",
  `Add the registry to \`components.json\`: \`"registries": { "@m3": "${site}/r/{name}.json" }\`.`,
  "Everything (theme, components, boilerplate): `npx shadcn add @m3/all`.",
  "Or some pieces, theme first the first time: `npx shadcn add @m3/theme @m3/<item>`. Later, just `npx shadcn add @m3/<item>`.",
  "Updates: run the same `add` again; `--diff` shows the changes first.",
]

const RULES = [
  "Colors come from tokens: `bg-md-primary-container`, `text-md-on-surface`, `text-md-on-surface-variant`, `bg-md-surface-container`, `border-md-outline-variant`, `bg-md-error` (or the shadcn ones: `bg-primary`, `text-muted-foreground`, `border-border`). Never hex, rgb or Tailwind palette colors like `bg-blue-500`.",
  "Shape, depth and motion are tokens too: `rounded-xl`, `shadow-elevation-1` to `shadow-elevation-3`, `ease-standard`, `ease-emphasized`, `duration-(--motion-duration-short)`.",
  "Composition uses Base UI's `render` prop, not Radix `asChild`: `<Button nativeButton={false} render={<Link to=\"/x\" />}>Open</Button>`, `<ListItem render={<button />}>`.",
  "Change callbacks receive the value, not an event: `onValueChange(value)`, `onCheckedChange(checked)`, `onOpenChange(open)`.",
  "Dark mode is the `.dark` class on `<html>` (for example next-themes with `attribute=\"class\"`). The tokens switch by themselves; do not add `dark:` color overrides.",
  "`cn` comes from `@/lib/utils`. Components are named exports of `@/components/ui/<name>`; boilerplate components are default exports of `@/boilerplate/<folder>/<File>`.",
  "In apps using the boilerplate, log through `Logger` from `@/boilerplate/utils/logger` with a code from `ErrorCodes`, not `console`.",
]

/** Everything the docs, the catalog and the gallery say about the registry, from the item sources. */
export function buildDocs({ items, sourceItems, cliGenerated, base, errors }) {
  const site = base.replace(/\/r$/, '')
  const entries = galleryEntries()
  const sectionOf = (item) => entries.find((e) => kebab(e.name) === item)?.name
  const linkOf = (section) => {
    const e = entries.find((x) => x.name === section)
    return e ? { href: `/gallery#${e.tab}/${section}`, section, tab: e.tab } : null
  }

  const docs = sourceItems.map((reg) => {
    const { files, ui } = items.get(reg.name)
    const main = files.find((f) => !isHelper(f))
    const useWhen = readFileSync(main, 'utf8').split('\n')[0].match(USE_WHEN)?.[1]
    if (!useWhen) errors.push(`${main}: line 1 must be a one-line doc comment "/** <What it is>. Use when <situation>. */"`)
    const example = entries.find((e) => kebab(e.name) === reg.name)?.example
    if (!example) errors.push(`${reg.name}: needs a <Snippet code={\`...\`} /> inside <Section name="${stem(main)}"> in ${ui ? GALLERIES[0] : GALLERIES[1]}`)
    const sources = files.map((f) => [f, readFileSync(f, 'utf8')])
    const allNames = new Set(sources.flatMap(([, s]) => exportsOf(s).map((e) => e.name)))
    const m3Deps = reg.registryDependencies.filter((d) => d.startsWith(base) && !d.endsWith('/theme.json'))
    const shadcnDeps = reg.registryDependencies.filter((d) => !d.includes('/') && d !== 'utils')
    return {
      example,
      folder: main.split('/').at(-2),
      imports: sources.map(([f, s]) => importLine(f, exportsOf(s))).filter(Boolean),
      m3Deps: m3Deps.map((d) => `@m3/${path.basename(d, '.json')}`),
      name: reg.name,
      npmDeps: reg.dependencies,
      shadcnDeps,
      types: sources.flatMap(([, s]) => [...variantLines(s), ...typeBlocks(s), ...signatures(s, allNames)]),
      ui,
      useWhen: useWhen ?? '',
    }
  })
  const components = docs.filter((d) => d.ui)
  const boilerplate = docs.filter((d) => !d.ui)
    .sort((a, b) => FOLDER_ORDER.indexOf(a.folder) - FOLDER_ORDER.indexOf(b.folder) || a.name.localeCompare(b.name))
  const shadcn = [...cliGenerated].sort()

  const pulls = (d) => {
    const list = [...d.m3Deps, ...d.shadcnDeps.map((s) => `shadcn ${s}`)]
    return list.length ? list.join(', ') : 'nothing beyond the theme'
  }
  const line = (d) => `- [${d.name}](${base}/${d.name}.json): ${d.useWhen} Install: \`npx shadcn add @m3/${d.name}\`. Pulls in: ${pulls(d)}.`

  // ── catalog.json: the structured form. The app and the gallery read this; llms.txt is rendered from it. ──
  const sections = {}
  for (const d of docs) {
    const section = sectionOf(d.name)
    if (section) sections[section] = { install: `npx shadcn add @m3/${d.name}`, m3Deps: d.m3Deps }
  }
  for (const name of shadcn) if (entries.some((e) => e.name === name)) sections[name] = { install: `npx shadcn add ${name}`, m3Deps: [] }
  if (entries.some((e) => e.name === 'theme')) sections.theme = { install: 'npx shadcn add @m3/theme', m3Deps: [] }

  const catalog = {
    name: 'm3',
    homepage: site,
    repo: REPO,
    summary: `Material Design 3 components for React, distributed as a shadcn registry: the shadcn/ui components (Base UI) restyled with M3 tokens, ${components.length} extra M3 components and an application boilerplate (${boilerplate.length} items: app shell, list page, route guard, http client, logger, ...). Tailwind CSS v4. \`npx shadcn add @m3/<item>\` copies the source into your project.`,
    notMui: { body: NOT_MUI, title: 'Not Material UI.' },
    install: installSteps(site),
    installNote: INSTALL_NOTE,
    rules: RULES,
    items: [...components, ...boilerplate].map((d) => ({
      name: d.name,
      kind: d.ui ? 'component' : 'boilerplate',
      useWhen: d.useWhen,
      install: `npx shadcn add @m3/${d.name}`,
      pulls: pulls(d),
      m3Deps: d.m3Deps,
      shadcnDeps: d.shadcnDeps,
      npmDeps: d.npmDeps,
      gallery: linkOf(sectionOf(d.name)),
    })),
    shadcn: shadcn.map((name) => ({ name, install: `npx shadcn add ${name}`, gallery: linkOf(name) })),
    sections,
  }

  // ── llms.txt and llms-full.txt, rendered from the catalog ──
  const head = `# m3-web

> ${catalog.summary}

This file is generated from the source by scripts/build-registry.mjs. [llms-full.txt](${site}/llms-full.txt) adds every item's exports, props and an example.

**${catalog.notMui.title}** ${catalog.notMui.body}

## Install

${catalog.install.map((step, i) => `${i + 1}. ${step}`).join('\n')}

${catalog.installNote}

## Rules for code that uses m3

${catalog.rules.map((r) => `- ${r}`).join('\n')}
`

  const llms = `${head}
## Components

${components.map(line).join('\n')}

## Boilerplate

${boilerplate.map(line).join('\n')}

## shadcn components

Installed from shadcn, standard API, restyled by \`@m3/theme\` (\`npx shadcn add <name>\`): ${shadcn.join(', ')}.

## Docs

- [Full reference](${site}/llms-full.txt): every item's use-when line, install command, exports, props and example
- [Live gallery](${site}/gallery): every component in all variants and states, plus the boilerplate's page components and utilities
- [Landing page](${site}/): what m3 is, install steps, and the catalog with copy buttons
- [Registry index](${site}/r/registry.json): every item; \`${site}/r/<name>.json\` has an item's full source
- [README](${REPO}/blob/main/README.md): overview, install, how to override the theme and the boilerplate, credits, license
- [AGENTS.md](${REPO}/blob/main/AGENTS.md): key rules, commands and repo map for AI assistants working in the m3 repo
- [Conventions](${REPO}/blob/main/docs/conventions.md): component, boilerplate and registry rules, code style, common tasks
- [Theming spec](${REPO}/blob/main/docs/theming.md): variable reference, color role recipe, how to create a theme, validation

## Source

- [src/theme.css](${REPO}/blob/main/src/theme.css): the active theme (all colors, radii, fonts, motion, elevation, layout)
- [src/themes](${REPO}/tree/main/src/themes): alternative themes
- [src/index.css](${REPO}/blob/main/src/index.css): maps theme variables to Tailwind utilities
- [src/components/ui](${REPO}/tree/main/src/components/ui): all components (shadcn-generated and ${components.length} hand-built)
- [src/boilerplate](${REPO}/tree/main/src/boilerplate): app shell, page header, list page, error boundary, route guard, logger, analytics, http client, cache, error codes
- [scripts/build-registry.mjs](${REPO}/blob/main/scripts/build-registry.mjs): generates the registry, llms.txt, llms-full.txt and catalog.json
- [scripts/check-theme.mjs](${REPO}/blob/main/scripts/check-theme.mjs): theme validator (variables, light and dark, WCAG contrast)

## Optional

- [LICENSE](${REPO}/blob/main/LICENSE): Apache License 2.0
`

  const section = (d) => `### ${d.name}

${d.useWhen}

- Install: \`npx shadcn add @m3/${d.name}\`
- Pulls in: ${pulls(d)}${d.npmDeps.length ? `; npm ${d.npmDeps.join(', ')}` : ''}
- Full source: [${base}/${d.name}.json](${base}/${d.name}.json)

Exports:

\`\`\`ts
${d.imports.join('\n')}
\`\`\`
${d.types.length ? `
Props, types and signatures (verbatim from the source):

\`\`\`ts
${d.types.join('\n\n')}
\`\`\`
` : ''}
Example:

\`\`\`tsx
${d.example ?? ''}
\`\`\`
`

  const llmsFull = `${head}
## Components

${components.map(section).join('\n')}
## Boilerplate

${boilerplate.map(section).join('\n')}
## shadcn components

Installed from shadcn, standard API, restyled by \`@m3/theme\` (\`npx shadcn add <name>\`): ${shadcn.join(', ')}.
`
  return { catalog: `${JSON.stringify(catalog, null, 2)}\n`, llms, llmsFull }
}
