// Runs after `vite build`. Writes real HTML for every public page in both
// languages, so search engines and link previews see the content without
// running JavaScript. Also writes:
//   app.html     empty shell for private and legacy routes (see vercel.json)
//   404.html     served by Vercel, with a 404 status, for unknown URLs
//   sitemap.xml  every public page with its language alternates
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { build } from 'vite'

const DIST = path.resolve('dist')
const SSR = path.resolve('node_modules/.prerender')

await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: SSR, emptyOutDir: true, copyPublicDir: false } })
const { render, loadPageData, PAGE_DATA_ID, SEO_PAGES, SITE_URL, langFromPath, localePath } = await import(
  new URL('../node_modules/.prerender/entry-server.js', import.meta.url).href
)

const template = await readFile(path.join(DIST, 'index.html'), 'utf8')
const TITLE = /<title>[^<]*<\/title>/
const ROOT = '<div id="root"></div>'
if (!TITLE.test(template) || !template.includes(ROOT)) throw new Error('index.html is missing its <title> or root element')

// Testimonials live in Supabase; a copy goes into their page's HTML
const data = await loadPageData()
const dataScript = data ? `<script type="application/json" id="${PAGE_DATA_ID}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : ''

async function page(url, file) {
  const html = await render(url)
  // React puts the head tags first, ahead of the page markup
  const [head] = html.match(/^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)*/)
  const body = html.slice(head.length)
  if (!head.includes('<title') || !body.includes('<h1')) throw new Error(`Prerender of ${url} is incomplete`)
  if (body.includes('<title') || body.includes('<div hidden id="S:')) throw new Error(`Prerender of ${url} has misplaced content`)

  const out = template
    .replace('<html lang="en">', `<html lang="${langFromPath(url)}">`)
    .replace(TITLE, () => head.replace(/<(title|meta|link)/g, '\n    <$1 data-prerendered=""').trim())
    .replace(ROOT, () => `<div id="root" data-prerendered="${url}">${body}</div>${url.endsWith('/testimonials') ? dataScript : ''}`)
  const target = path.join(DIST, file)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, out)
}

await writeFile(
  path.join(DIST, 'app.html'),
  template.replace(TITLE, m => `${m}\n    <meta name="robots" content="noindex" />`),
)
await page('/404', '404.html')

const urls = []
for (const p of Object.keys(SEO_PAGES)) {
  for (const lang of ['en', 'ja']) {
    const url = localePath(p, lang)
    await page(url, path.join(url, 'index.html'))
    const links = [['en', 'en'], ['ja', 'ja'], ['x-default', 'en']]
      .map(([tag, l]) => `    <xhtml:link rel="alternate" hreflang="${tag}" href="${SITE_URL}${localePath(p, l)}" />\n`)
      .join('')
    urls.push(`  <url>\n    <loc>${SITE_URL}${url}</loc>\n${links}  </url>\n`)
  }
}
await writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('')}</urlset>\n`,
)

await rm(SSR, { recursive: true, force: true })
console.log(`Prerendered ${urls.length} pages, 404.html, app.html and sitemap.xml (${data ? data.items.length : 'no'} testimonials)`)
// The Supabase client keeps timers running
process.exit(0)
