/* eslint-disable react-refresh/only-export-components -- build-time only, never hot-reloaded */
// Renders one page to HTML at build time. Used by scripts/prerender.mjs.
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'
import { setPageData, type TestimonialsData } from './lib/pageData'
import { fetchSiteProfiles, fetchTestimonials } from './lib/premium'

export { SEO_PAGES, SITE_URL } from './content/seo'
export { JA_FONTS_ID, JA_FONTS_URL, PAGE_FONTS_ID } from './lib/jaFonts'
export { PAGE_DATA_ID } from './lib/pageData'
export { langFromPath, localePath } from './lib/locale'

/** Published testimonials and founder, or null if Supabase cannot be reached
 *  or nothing is published. The page then loads them in the browser only. */
export async function loadPageData(): Promise<TestimonialsData | null> {
  let data: TestimonialsData | null = null
  try {
    const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timed out')), 15000))
    const [items, profiles] = await Promise.race([Promise.all([fetchTestimonials(), fetchSiteProfiles()]), timeout])
    if (items.length > 0) data = { items, founder: profiles[0] ?? null }
  } catch (err) {
    console.warn('Testimonials not prerendered:', (err as Error).message ?? err)
  }
  setPageData(data)
  return data
}

export async function render(url: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    {
      // Keep every section in place instead of streaming large ones in later
      progressiveChunkSize: Infinity,
      onError(err) {
        throw err
      },
    },
  )
  return new Response(prelude).text()
}
