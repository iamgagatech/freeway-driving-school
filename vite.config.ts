import { createServer, defineConfig, type Plugin, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Fills each HTML file with its finished page: title, description, link preview
 * and content. Visitors on slow connections can read before any script arrives,
 * and every address works when opened directly.
 */
function staticPages(): Plugin {
  let server: ViteDevServer | undefined
  let building = false
  const load = () =>
    server!.ssrLoadModule('/src/prerender.tsx') as Promise<typeof import('./src/prerender')>

  return {
    name: 'static-pages',
    configureServer(devServer) {
      server = devServer
    },
    async buildStart() {
      if (server) return
      building = true
      server = await createServer({
        configFile: false,
        appType: 'custom',
        logLevel: 'error',
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true },
      })
    },
    transformIndexHtml: {
      order: 'post',
      async handler(html, { bundle }) {
        const id = html.match(/data-page="(\w+)"/)?.[1]
        if (!id) return html
        const { head, body } = (await load()).renderPage(id as never)
        const fonts = Object.keys(bundle ?? {})
          .filter((file) => /(fraunces|manrope)-latin-wght-normal/.test(file))
          .map((file) => `<link rel="preload" href="/${file}" as="font" type="font/woff2" crossorigin />\n    `)
          .join('')
        return html.replace('<!--head-->', () => fonts + head).replace('<!--page-->', () => body)
      },
    },
    async generateBundle() {
      const { robots, sitemap } = await load()
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots() })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
    },
    async closeBundle() {
      if (building) await server?.close()
    },
  }
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), staticPages()],
  build: {
    rollupOptions: {
      input: ['index.html', 'about.html', 'training.html', 'learner-guide.html', 'contact.html', '404.html'],
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: ['.e2b.app'],
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app'],
  },
})
