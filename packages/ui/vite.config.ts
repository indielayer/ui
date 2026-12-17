/// <reference types="vitest" />
import { existsSync } from 'node:fs'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { visualizer } from 'rollup-plugin-visualizer'
import tailwindcssPostcss from '@tailwindcss/postcss'

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import injectCss from './injectcss'

// A re-export entry is hoisted into the consumer's initial chunk by Rolldown.
// Copy the compiled SFC module and add the named export the subpath publishes.
async function writeDatepickerSubpath() {
  const dir = resolve(__dirname, 'lib/components/datepicker')

  if (!existsSync(resolve(__dirname, 'lib/index.js'))) return

  const script = (await readdir(dir)).find((name) => name.includes('vue_type_script_setup') && name.endsWith('.js'))

  if (!script) throw new Error('datepicker subpath: compiled script module was not emitted')

  const source = await readFile(join(dir, script), 'utf8')
  const next = source.replace(
    /export \{ ([A-Za-z0-9_$]+) as default \};?\s*$/,
    'export { $1 as default, $1 as XDatepicker };\n',
  )

  if (next === source) throw new Error('datepicker subpath: compiled script has no default export')

  await writeFile(join(dir, 'XDatepicker.js'), next)
}

function datepickerSubpath() {
  return {
    name: 'datepicker-subpath',
    apply: 'build' as const,
    async closeBundle() {
      await writeDatepickerSubpath()
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const isBuild = command === 'build'
  const viteEnv = loadEnv(mode, `.env.${mode}`)

  if (mode === 'docs') {
    return {
      base: viteEnv.VITE_BASE || '/',
      plugins: [vue(), vueJsx()],
      css: {
        postcss: {
          plugins: [tailwindcssPostcss()],
        },
      },
      publicDir: 'public',
      resolve: {
        alias: {
          '@': fileURLToPath(new URL('./docs', import.meta.url)),
          '@indielayer/ui': fileURLToPath(new URL('./src', import.meta.url)),
        },
      },
      build: {
        outDir: 'dist',
        emptyOutDir: true,
      },
      ssgOptions: {
        script: 'async',
        formatting: false,
        beastiesOptions: false,
        dirStyle: 'nested',
        includedRoutes(paths: string[]) {
          return paths.filter((path) => {
            if (path.includes(':') || path.includes('*')) return false
            if (path === '/play') return false

            return true
          })
        },
      },
    }
  }

  const plugins: PluginOption = [
    vue(),
    vueJsx(),
    injectCss(),
    datepickerSubpath(),
  ]

  if (isBuild) {
    if (viteEnv.VITE_VISUALIZER === 'Y') plugins.push(visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
    }) as PluginOption)
  }

  return {
    plugins,
    publicDir: 'exports',
    build: {
      outDir: 'lib',
      lib: {
        entry: resolve(__dirname, 'src/index.ts'),
        fileName: (format) => {
          if (format === 'umd') return 'index.umd.js'

          return '[name].js'
        },
      },
      rollupOptions: {
        external: ['vue'],
        output: [{
          format: 'es',
          preserveModules: true,
          preserveModulesRoot: 'src',
          exports: 'named',
          globals: {
            vue: 'Vue',
          },
        }, {
          format: 'umd',
          name: 'IndielayerUI',
          exports: 'named',
          globals: {
            vue: 'Vue',
          },
        }],
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./vitest.setup.ts'],
      exclude: ['**/lib/**', '**/node_modules/**', '**/dist/**', '**/cypress/**', '**/.{idea,git,cache,output,temp}/**'],
    },
  }
})
