#!/usr/bin/env node
// Smoke-check the @indielayer/ui/datepicker subpath against a built package.
// Run from the repo root after `pnpm build` (lib/ must exist).
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { mkdtemp, mkdir, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const uiPkg = join(repoRoot, 'packages/ui')
const require = createRequire(join(uiPkg, 'package.json'))
const { build } = require('vite')

// Aria label from @vuepic/vue-datepicker's JS. Calendar CSS is injected into
// the main entry, so a dp__ class is not evidence the runtime stayed in the entry.
const RUNTIME_MARKER = 'Month picker'

function fail(message) {
  const error = new Error(`datepicker subpath smoke failed: ${message}`)

  error.name = 'DatepickerSubpathSmokeError'

  throw error
}

async function collectJs(dir) {
  const files = []

  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)

    if (entry.isDirectory()) files.push(...await collectJs(path))
    else if (entry.name.endsWith('.js')) files.push(path)
  }

  return files
}

function specifiers(code, kind) {
  const pattern = kind === 'dynamic'
    ? /import\(\s*['"](\.[^'"]+)['"]\s*\)/g
    : /(?:\bfrom\s*|import\s*)['"](\.[^'"]+)['"]/g
  const specs = []

  for (const match of code.matchAll(pattern)) {
    if (kind === 'static' && match[0].startsWith('import(')) continue

    specs.push(match[1])
  }

  return specs
}

function resolveChunk(fromFile, specifier, byPath) {
  if (!specifier.startsWith('.')) return null

  return byPath.get(resolve(dirname(fromFile), specifier)) || null
}

// Static imports load with the page. Dynamic import() is the only lazy edge.
function reachable(starts, byPath, followDynamic) {
  const seen = new Set()
  const queue = [...starts]

  while (queue.length) {
    const file = queue.pop()

    if (!file || seen.has(file.path)) continue

    seen.add(file.path)

    for (const specifier of specifiers(file.code, 'static')) {
      const next = resolveChunk(file.path, specifier, byPath)

      if (next) queue.push(next)
    }

    if (!followDynamic) continue

    for (const specifier of specifiers(file.code, 'dynamic')) {
      const next = resolveChunk(file.path, specifier, byPath)

      if (next) queue.push(next)
    }
  }

  return seen
}

const entryFile = join(uiPkg, 'lib/components/datepicker/XDatepicker.js')

try {
  await readFile(entryFile)
} catch {
  fail(`missing built entry ${entryFile}. Run pnpm build first.`)
}

const appDir = await mkdtemp(join(tmpdir(), 'indielayer-datepicker-'))

try {
  const modulesDir = join(appDir, 'node_modules')

  await mkdir(join(modulesDir, '@indielayer'), { recursive: true })
  await symlink(uiPkg, join(modulesDir, '@indielayer/ui'))
  await symlink(dirname(require.resolve('vue/package.json')), join(modulesDir, 'vue'))

  await writeFile(join(appDir, 'main.js'), `import { XButton } from '@indielayer/ui'

console.log(XButton)
console.log(import('@indielayer/ui/datepicker'))
`)

  await writeFile(join(appDir, 'resolve.mjs'), `import { XDatepicker } from '@indielayer/ui/datepicker'

if (!XDatepicker || XDatepicker.name !== 'XDatepicker') {
  console.error('expected named XDatepicker export, got', XDatepicker && XDatepicker.name)
  process.exit(1)
}
`)

  const resolved = spawnSync(process.execPath, ['resolve.mjs'], {
    cwd: appDir,
    encoding: 'utf8',
  })

  if (resolved.status !== 0) {
    fail(`package export did not resolve XDatepicker\n${resolved.stdout}\n${resolved.stderr}`)
  }

  const outDir = join(appDir, 'dist')

  await build({
    root: appDir,
    logLevel: 'error',
    build: {
      outDir,
      emptyOutDir: true,
      minify: false,
      rollupOptions: {
        input: join(appDir, 'main.js'),
        output: {
          format: 'es',
          entryFileNames: 'entry.js',
          chunkFileNames: 'chunks/[name].js',
        },
      },
    },
  })

  const sources = await Promise.all((await collectJs(outDir)).map(async (path) => ({
    path,
    code: await readFile(path, 'utf8'),
  })))
  const byPath = new Map(sources.map((file) => [file.path, file]))
  const entry = byPath.get(join(outDir, 'entry.js'))

  if (!entry) fail(`missing entry.js in ${outDir}`)

  const hasMarker = (path) => byPath.get(path).code.includes(RUNTIME_MARKER)
  const eager = reachable([entry], byPath, false)
  const asyncRoots = []

  for (const path of eager) {
    for (const specifier of specifiers(byPath.get(path).code, 'dynamic')) {
      const next = resolveChunk(path, specifier, byPath)

      if (next) asyncRoots.push(next)
    }
  }

  const lazy = reachable(asyncRoots, byPath, true)
  const listing = sources
    .map((file) => `${file.path} marker=${file.code.includes(RUNTIME_MARKER)} eager=${eager.has(file.path)}`)
    .join('\n')

  if ([...eager].some(hasMarker)) {
    fail(`vue-datepicker runtime loads with the entry through a static import\n${listing}`)
  }

  if (![...lazy].some(hasMarker)) {
    fail(`no dynamically imported chunk contains the vue-datepicker runtime\n${listing}`)
  }

  console.log('datepicker subpath smoke ok')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  await rm(appDir, { recursive: true, force: true })
}
