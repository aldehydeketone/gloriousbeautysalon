import { resolve } from 'path'
import { defineConfig } from 'vite'

const projectRoot = resolve(__dirname)
const pagesRoot = resolve(projectRoot, 'src/pages')

export default defineConfig({
  root: pagesRoot,
  publicDir: resolve(projectRoot, 'public'),
  build: {
    outDir: resolve(projectRoot, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(pagesRoot, 'index.html'),
        pricing: resolve(pagesRoot, 'pricing.html'),
        notfound: resolve(pagesRoot, '404.html'),
      },
    },
  },
})
