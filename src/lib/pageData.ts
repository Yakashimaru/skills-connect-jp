// Testimonials and the founder profile as they were at build time. The
// prerender script puts them in the page's HTML, so crawlers that do not run
// JavaScript can read them. The page still fetches the latest from Supabase.
import type { SiteProfile, Testimonial } from './premium'

export type TestimonialsData = { items: Testimonial[]; founder: SiteProfile | null }

export const PAGE_DATA_ID = 'page-data'

let data: TestimonialsData | null | undefined

/** Used by the prerender script, where there is no document to read */
export function setPageData(value: TestimonialsData | null) {
  data = value
}

/** Null when the page was not prerendered with data */
export function getPageData() {
  if (data === undefined) {
    const json = document.getElementById(PAGE_DATA_ID)?.textContent
    data = json ? (JSON.parse(json) as TestimonialsData) : null
  }
  return data
}
