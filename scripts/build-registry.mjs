// Generates registry.json for the shadcn CLI, then `shadcn build` turns it into public/r/*.json.
//
//   npm run registry:build                                         # items point at https://m3.khojlabs.com/r
//   M3_REGISTRY_URL=http://localhost:4199/r npm run registry:build  # for a local install test
//   npm run check:registry                                         # validate only; writes nothing
//
// It also writes public/llms.txt, public/llms-full.txt and public/catalog.json (see registry-docs.mjs).
// catalog.json is what the landing page (/) and the gallery install lines read at runtime.
//
// Nothing here is edited by hand. Items are discovered from the folders below, the theme item is read from
// src/theme.css + src/index.css, and each item's npm, registry and env dependencies are read from its source.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { buildDocs } from './registry-docs.mjs'

const CHECK = process.argv.includes('--check')
const BASE = (process.env.M3_REGISTRY_URL ?? 'https://m3.khojlabs.com/r').replace(/\/$/, '')
const THEME = 'theme'
const ALL = 'all'
const UI = 'src/components/ui'
const BOILERPLATE = ['common', 'config', 'layouts', 'pages', 'utils'].map((d) => `src/boilerplate/${d}`)
const PEER = new Set(['react', 'react-dom'])
// Everything m3 installs lands under this folder in the consumer's project. UI components follow the consumer's
// components.json aliases (ui -> @/m3-web/ui, utils -> @/m3-web/lib/utils); the rest is placed by `target`.
const OWNED = 'src/m3-web'
// m3's sources import `@/components/ui/...`, `@/lib/utils` and `@/boilerplate/...`; in a consumer all three live in
// the m3-owned folder. The shadcn CLI does not rewrite these, so the built items do.
const REWRITES = [
  ['@/components/ui/', '@/m3-web/ui/'],
  ['@/lib/utils', '@/m3-web/lib/utils'],
  ['@/boilerplate/', '@/m3-web/boilerplate/'],
]
// `cn`, shipped as m3's own file: the consumer's src/lib/utils.ts is theirs and may not exist.
const UTILS = { name: 'm3-utils', path: 'src/lib/utils.ts', target: `~/${OWNED}/lib/utils.ts` }
const RULES = { name: 'ui-rules', path: 'docs/UI-RULES.md', target: `~/${OWNED}/UI-RULES.md` }

// shadcn's own components; installed from the consumer's style, never shipped by m3.
const eslintSrc = readFileSync('eslint.config.js', 'utf8')
const cliGenerated = new Set(
  [...eslintSrc.match(/const cliGenerated = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1])
)
const errors = []

// ── Discovery ─────────────────────────────────────────────────────────────────
// A helper file (list.variants.ts, analytics.types.ts) ships inside the item of the file it is named after.
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const stem = (file) => path.basename(file).replace(/\.tsx?$/, '')
const ownerStem = (file) => stem(file).replace(/\.(types|variants)$/, '')

const items = new Map() // name → { files: [], ui, lib }
const itemOfFile = new Map() // path without extension → item name
function register(dir, ui) {
  const files = readdirSync(dir).filter((f) => /\.tsx?$/.test(f)).map((f) => `${dir}/${f}`)
  for (const file of files) {
    if (ui && cliGenerated.has(stem(file))) continue
    const name = kebab(ownerStem(file))
    if (items.has(name) && !items.get(name).files[0].startsWith(dir)) errors.push(`item name "${name}" is used twice`)
    const item = items.get(name) ?? { files: [], ui, lib: dir.endsWith('/utils') || dir.endsWith('/config') }
    item.files.push(file)
    items.set(name, item)
    itemOfFile.set(file.replace(/\.tsx?$/, ''), name)
  }
}
register(UI, true)
BOILERPLATE.forEach((d) => register(d, false))

// ── CSS parsing (theme item) ──────────────────────────────────────────────────
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '')

/** Top-level blocks as [prelude, body] pairs, matching braces. */
function blocks(css) {
  const out = []
  let depth = 0, start = 0, prelude = ''
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') {
      if (depth++ === 0) { prelude = css.slice(start, i).trim().split(';').pop().trim(); start = i + 1 }
    } else if (css[i] === '}' && --depth === 0) {
      out.push([prelude, css.slice(start, i)])
      start = i + 1
    }
  }
  return out
}

/** Custom-property declarations directly in a block body (nested blocks skipped). */
function decls(body) {
  const flat = body.replace(/\{[^{}]*\}/g, '')
  return Object.fromEntries([...flat.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
}

const pkgName = (spec) => spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/')

function themeItem() {
  const theme = stripComments(readFileSync('src/theme.css', 'utf8'))
  const index = stripComments(readFileSync('src/index.css', 'utf8'))
  const light = {}, dark = {}
  for (const [prelude, body] of blocks(theme)) {
    if (prelude === ':root') Object.assign(light, decls(body))
    else if (prelude.includes('prefers-color-scheme: dark')) {
      for (const [inner, innerBody] of blocks(body)) if (inner === ':root') Object.assign(dark, decls(innerBody))
    }
  }
  // The shadcn mapping (--primary: var(--md-primary) …) must also sit in .dark, or the consumer's own .dark
  // values for --primary etc. would win over it.
  const mapping = Object.fromEntries(Object.entries(light).filter(([, v]) => /^var\(--md-/.test(v)))
  const inline = blocks(index).find(([p]) => p === '@theme inline')?.[1] ?? ''
  if (!Object.keys(dark).length || !Object.keys(mapping).length || !inline) {
    errors.push('theme: could not find the dark block, the shadcn mapping or @theme inline')
  }
  const strip = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k.slice(2), v]))
  const imports = [...theme.matchAll(/@import\s+["']([^"']+)["']/g)].map((m) => m[1])
  return {
    name: THEME,
    type: 'registry:theme',
    title: 'M3 theme',
    description: 'Material Design 3 tokens: color roles (light and dark), shape, motion, elevation and type.',
    dependencies: imports.map(pkgName),
    cssVars: { theme: strip(decls(inline)), light: strip(light), dark: strip({ ...dark, ...mapping }) },
    css: {
      ...Object.fromEntries(imports.map((i) => [`@import "${i}"`, {}])),
      '@layer base': {
        'button:not(:disabled), [role="button"]:not([aria-disabled="true"])': { cursor: 'pointer' },
      },
    },
  }
}

// ── Source → dependencies ─────────────────────────────────────────────────────
const envExample = existsSync('.env.example')
  ? Object.fromEntries([...readFileSync('.env.example', 'utf8').matchAll(/^(\w+)=(.*)$/gm)].map((m) => [m[1], m[2]]))
  : {}

/** The item a project-local import points at, or undefined. */
function localItem(spec, from) {
  const abs = spec.startsWith('@/') ? spec.replace('@/', 'src/') : path.join(path.dirname(from), spec)
  return itemOfFile.get(abs.replace(/\.tsx?$/, ''))
}

function sourceItem(name, { files, ui, lib }) {
  const dependencies = new Set(), envVars = {}
  const registryDependencies = new Set([`${BASE}/${THEME}.json`])
  for (const file of files) {
    const src = readFileSync(file, 'utf8')
    for (const [, spec] of src.matchAll(/^(?:import|export)\s[^'"]*?from\s+["']([^"']+)["']/gm)) {
      const shadcn = spec.startsWith('@/components/ui/') && cliGenerated.has(spec.split('/').pop())
      if (spec === '@/lib/utils') registryDependencies.add(`${BASE}/${UTILS.name}.json`)
      else if (shadcn) registryDependencies.add(spec.split('/').pop())
      else if (spec.startsWith('@/') || spec.startsWith('.')) {
        const own = localItem(spec, file)
        if (!own) errors.push(`${file}: imports ${spec}, which is not in the registry`)
        else if (own !== name) registryDependencies.add(`${BASE}/${own}.json`)
      } else if (!PEER.has(pkgName(spec))) dependencies.add(pkgName(spec))
    }
    for (const [, key] of src.matchAll(/import\.meta\.env\.(VITE_\w+)/g)) envVars[key] = envExample[key] ?? ''
  }
  // Boilerplate lands in the m3-owned folder; rewriteImports() points its @/boilerplate/... imports there.
  const entry = (file) =>
    ui ? { path: file, type: 'registry:ui' } : { path: file, type: 'registry:file', target: `~/${OWNED}/${file.replace('src/', '')}` }
  return {
    name,
    type: ui ? 'registry:ui' : lib ? 'registry:lib' : 'registry:component',
    dependencies: [...dependencies].sort(),
    registryDependencies: [...registryDependencies],
    ...(Object.keys(envVars).length && { envVars }),
    files: files.map(entry),
  }
}

const sourceItems = [...items].sort(([a], [b]) => a.localeCompare(b)).map(([n, i]) => sourceItem(n, i))
// The rules for agents and people working in a product that uses m3. Not a component: no gallery section or example.
const utilsItem = {
  name: UTILS.name,
  type: 'registry:lib',
  title: 'cn',
  description: 'The cn class-name helper that every m3 component imports.',
  dependencies: ['cn'],
  files: [{ path: UTILS.path, type: 'registry:file', target: UTILS.target }],
}
const rulesItem = {
  name: RULES.name,
  type: 'registry:file',
  title: 'UI rules',
  description: 'Rules for working in a product that uses m3: what is read-only, and how to upgrade.',
  files: [{ path: RULES.path, type: 'registry:file', target: RULES.target }],
}
const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'm3',
  homepage: 'https://m3.khojlabs.com',
  items: [
    themeItem(),
    {
      name: ALL,
      // registry:theme, so `add @m3/all` on its own replaces the app's existing colors (the CLI only does
      // that when the first item is a theme).
      type: 'registry:theme',
      title: 'Everything in m3',
      description: 'The theme, every m3 component and the whole boilerplate.',
      registryDependencies: [`${BASE}/${THEME}.json`, ...[rulesItem, utilsItem, ...sourceItems].map((i) => `${BASE}/${i.name}.json`)],
    },
    rulesItem,
    utilsItem,
    ...sourceItems,
  ],
}

// public/llms.txt + public/llms-full.txt: what each item is for, its API and an example, read from the same source.
const docs = buildDocs({ base: BASE, cliGenerated, errors, items, sourceItems })

if (errors.length) {
  console.error(`✗ registry\n${errors.map((e) => `  ${e}`).join('\n')}`)
  process.exit(1)
}
if (CHECK) {
  console.log(`✓ registry: ${sourceItems.length} items + theme + all, every import resolves, every item has a use-when line and an example`)
} else {
  writeFileSync('registry.json', `${JSON.stringify(registry, null, 2)}\n`)
  writeFileSync('public/llms.txt', docs.llms)
  writeFileSync('public/llms-full.txt', docs.llmsFull)
  writeFileSync('public/catalog.json', docs.catalog)
  execFileSync('npx', ['shadcn', 'build'], { stdio: 'inherit' })
  rewriteImports()
}

function rewriteImports() {
  for (const f of readdirSync('public/r').filter((n) => n.endsWith('.json'))) {
    const file = `public/r/${f}`
    const item = JSON.parse(readFileSync(file, 'utf8'))
    let changed = false
    for (const x of item.files ?? []) {
      const next = REWRITES.reduce((c, [from, to]) => c?.replaceAll(from, to), x.content)
      if (next !== x.content) { x.content = next; changed = true }
    }
    if (changed) writeFileSync(file, `${JSON.stringify(item, null, 2)}\n`)
  }
}
