// Japanese fonts cut down to the characters on one page. The full fonts cost
// about 1 MB per visit; these cost a fraction of that. Text that arrives later
// falls through to the full font, loaded after the page (src/lib/jaFonts.ts).
import { createHash } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'

// Google sends woff2 only to browsers it recognises
const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36' }

async function get(url) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) })
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`)
  return res
}

const stripTags = html => html.replace(/<script.*?<\/script>/gs, '').replace(/<[^>]+>/g, '')
const japanese = text => [...new Set(text)].filter(c => c.codePointAt(0) > 0x2e7f).sort().join('')

async function subset(family, google, weights, chars, dir) {
  const css = await (await get(`https://fonts.googleapis.com/css2?family=${google}:wght@${weights.replace(' ', '..')}&text=${encodeURIComponent(chars)}`)).text()
  const urls = [...css.matchAll(/url\((https:[^)]+)\) format\('woff2'\)/g)].map(m => m[1])
  if (urls.length !== 1) throw new Error(`expected one ${google} file, got ${urls.length}`)
  const file = Buffer.from(await (await get(urls[0])).arrayBuffer())
  const name = `${google.toLowerCase().replaceAll('+', '-')}-${createHash('sha256').update(file).digest('hex').slice(0, 10)}.woff2`
  await writeFile(path.join(dir, name), file)
  return `@font-face{font-family:'${family}';font-weight:${weights};font-display:swap;src:url(/assets/${name}) format('woff2')}`
}

/** Writes the page's fonts to `dir` and returns the CSS that uses them.
 *  Family names must match --font-display and --font-body in index.css. */
export async function pageFonts(html, dir) {
  const display = [...html.matchAll(/<(\w+)[^>]* class="[^"]*\bfont-display\b[^"]*"[^>]*>(.*?)<\/\1>/gs)].map(m => stripTags(m[2])).join('')
  return (
    await Promise.all([
      subset('Page Serif JP', 'Noto+Serif+JP', '400 500', japanese(display), dir),
      subset('Page Sans JP', 'Noto+Sans+JP', '400 600', japanese(stripTags(html)), dir),
    ])
  ).join('')
}
