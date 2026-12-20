import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { releasePublicFiles } from './src/publication.js'

export default defineConfig(({ command, mode }) => {
  const review = loadEnv(mode, cwd()).VITE_PORTFOLIO_REVIEW === '1'

  return {
    base: '/',
    publicDir: command === 'build' && !review ? false : 'public',
    define: { 'import.meta.env.VITE_PORTFOLIO_REVIEW': JSON.stringify(review ? '1' : '0') },
    plugins: [react(), {
      name: 'inline-local-fonts',
      transformIndexHtml: {
        order: 'post',
        async handler() {
          const css = await readFile(resolve('src/fonts.css'), 'utf8')
          return [{ tag: 'style', children: css, injectTo: 'head' }]
        },
      },
    }, {
      name: 'release-public-assets',
      apply: 'build',
      async writeBundle(options) {
        if (review) return
        await Promise.all(releasePublicFiles.map(async (file) => {
          const destination = resolve(options.dir, file)
          await mkdir(dirname(destination), { recursive: true })
          await copyFile(resolve('public', file), destination)
        }))
      },
    }],
  }
})
