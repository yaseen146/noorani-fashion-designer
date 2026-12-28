import { fileURLToPath } from 'node:url'
import { readFile } from 'node:fs/promises'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { href, resolveRoute } from './src/app/routes'

// Match the directory indexes and localized 404 responses required of the static host.
const staticPreview: Plugin = {
  name: 'localized-preview',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!req.headers.accept?.includes('text/html')) return next()
      const path = req.url?.split('?')[0] ?? '/'
      const { locale, page } = resolveRoute(path)
      if (page !== 'missing') {
        req.url = href(locale, page).replace(/\/$/, '') + '/index.html'
        return next()
      }
      readFile('dist' + href(locale, 'home') + '404.html')
        .then((body) => {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(body)
        })
        .catch(next)
    })
  },
}
export default defineConfig({
  plugins: [react(), tailwindcss(), staticPreview],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
