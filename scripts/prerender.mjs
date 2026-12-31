import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Render each entry from the same components and FAQ data that the browser hydrates.
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  for (const path of ['/', '/support', '/apple-log-to-rec709', '/make-a-cube-lut', '/privacy']) {
    const file = path === '/' ? 'dist/index.html' : `dist${path}/index.html`
    const html = await readFile(file, 'utf8')
    const root = '<div id="root"></div>'
    if (!html.includes(root)) throw new Error(`Missing page root in ${file}`)
    const markup = renderToString(createElement(App, { path }))
    await writeFile(file, html.replace(root, () => `<div id="root">${markup}</div>`))
  }
} finally {
  await server.close()
}
