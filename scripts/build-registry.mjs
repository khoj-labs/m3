// Generates registry.json for the shadcn CLI, then `shadcn build` turns it into public/r/*.json.
//
//   npm run registry:build                                    # items point at https://m3.khojlabs.com/r
//   M3_REGISTRY_URL=http://localhost:4173/r npm run registry:build   # for a local install test
//
// Nothing here is edited by hand: the theme item is read from src/theme.css and src/index.css, and each
// item's npm and registry dependencies are read from its imports. Add an item by adding a line to ITEMS.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const BASE = (process.env.M3_REGISTRY_URL ?? 'https://m3.khojlabs.com/r').replace(/\/$/, '')
const THEME = 'theme'

// name → source file. Type and install target follow from the path.
const ITEMS = {
  fab: 'src/components/ui/fab.tsx',
  spinner: 'src/boilerplate/common/Spinner.tsx',
}

// shadcn's own components; installed from the consumer's style, never shipped by m3.
const eslintSrc = readFileSync('eslint.config.js', 'utf8')
const cliGenerated = new Set([...eslintSrc.match(/const cliGenerated = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]))
const PEER = new Set(['react', 'react-dom'])

// ── CSS parsing ───────────────────────────────────────────────────────────────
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
  const strip = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k.slice(2), v]))
  const [, inline] = blocks(index).find(([p]) => p === '@theme inline')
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

// ── Imports → dependencies ─────────────────────────────────────────────────────
const pkgName = (spec) => spec.split('/').slice(0, spec.startsWith('@') ? 2 : 1).join('/')
const itemByFile = Object.fromEntries(Object.entries(ITEMS).map(([name, file]) => [file.replace(/\.tsx?$/, ''), name]))

function sourceItem(name, file) {
  const src = readFileSync(file, 'utf8')
  const specs = [...src.matchAll(/^import\s[^'"]*["']([^"']+)["']/gm)].map((m) => m[1])
  const dependencies = new Set(), registryDependencies = new Set([`${BASE}/${THEME}.json`])
  for (const spec of specs) {
    if (spec === '@/lib/utils') registryDependencies.add('utils')
    else if (spec.startsWith('@/components/ui/') && cliGenerated.has(spec.split('/').pop())) {
      registryDependencies.add(spec.split('/').pop())
    } else if (spec.startsWith('@/')) {
      const own = itemByFile[spec.replace('@/', 'src/')]
      if (!own) throw new Error(`${file}: imports ${spec}, which is not a registry item. Add it to ITEMS.`)
      registryDependencies.add(`${BASE}/${own}.json`)
    } else if (!spec.startsWith('.') && !PEER.has(pkgName(spec))) dependencies.add(pkgName(spec))
  }
  const ui = file.startsWith('src/components/ui/')
  // Boilerplate keeps its folder so its @/boilerplate/... imports resolve in the consumer's project too.
  const entry = ui ? { path: file, type: 'registry:ui' } : { path: file, type: 'registry:file', target: `~/${file}` }
  return {
    name,
    type: ui ? 'registry:ui' : 'registry:component',
    dependencies: [...dependencies].sort(),
    registryDependencies: [...registryDependencies],
    files: [entry],
  }
}

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'm3',
  homepage: 'https://m3.khojlabs.com',
  items: [themeItem(), ...Object.entries(ITEMS).map(([n, f]) => sourceItem(n, f))],
}
writeFileSync('registry.json', `${JSON.stringify(registry, null, 2)}\n`)
execFileSync('npx', ['shadcn', 'build'], { stdio: 'inherit' })
