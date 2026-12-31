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
  const { guides } = await server.ssrLoadModule('/src/guideContent.ts')
  const origin = 'https://lutdesigner.com'
  const entries = []
  for (const path of ['/', '/support', ...guides.map(guide => '/' + guide.slug), '/privacy']) {
    const file = path === '/' ? 'dist/index.html' : `dist${path}/index.html`
    const html = await readFile(file, 'utf8')
    const root = '<div id="root"></div>'
    if (!html.includes(root)) throw new Error(`Missing page root in ${file}`)
    const markup = renderToString(createElement(App, { path }))
    const url = origin + (path === '/' ? '/' : path + '/')
    const guide = guides.find(item => '/' + item.slug === path)
    const images = new Set()
    for (const [, src] of markup.matchAll(/<img\b[^>]*\bsrc="(\/[\w./-]+\.webp)"/g)) {
      if (src !== '/app-icon.webp') images.add(origin + src)
    }
    const imageTags = [...images].map(src => `    <image:image><image:loc>${src}</image:loc></image:image>`)
    entries.push(['  <url>', `    <loc>${url}</loc>`, ...imageTags, '  </url>'].join('\n'))

    let output = html.replace(root, () => `<div id="root">${markup}</div>`)
    if (guide) {
      const article = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: guide.title,
        description: guide.intro,
        mainEntityOfPage: url,
        inLanguage: 'en',
        image: [...images],
        articleSection: guide.steps.map(step => step.title),
      }
      const json = JSON.stringify(article).replaceAll('<', '\\u003c')
      output = output.replace('</head>', () => `<script type="application/ld+json">${json}</script>\n  </head>`)
    }
    await writeFile(file, output)
  }
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`)
} finally {
  await server.close()
}
