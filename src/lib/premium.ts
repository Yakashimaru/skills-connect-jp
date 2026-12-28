import { supabase } from './supabase'

// Public URL of an image in the site-images bucket. Swap an image by
// re-uploading a file with the same name; no deploy needed.
export function siteImage(name: string) {
  return supabase.storage.from('site-images').getPublicUrl(name).data.publicUrl
}

export type SiteProfile = {
  id: string
  name_en: string
  name_ja: string
  title_en: string
  title_ja: string
  summary_en: string
  summary_ja: string
  bio_en: string
  bio_ja: string
  photo_url: string | null
}

export type MemberOfferRow = {
  programme_id: '3m' | '6m' | '12m' | 'private'
  original_price: string
  price_en: string
  price_ja: string
  payment_link: string | null
  // Line under the price: the upfront total, or the travel note
  note_en: string
  note_ja: string
  // Only filled for the invitation-only tier; the others use site copy
  label_en: string
  label_ja: string
  name_en: string
  name_ja: string
  features_en: string[]
  features_ja: string[]
}

export async function fetchSiteProfiles() {
  const { data, error } = await supabase
    .from('site_profiles')
    .select('id, name_en, name_ja, title_en, title_ja, summary_en, summary_ja, bio_en, bio_ja, photo_url')
    .order('sort_order')
  if (error) throw error
  return (data ?? []) as SiteProfile[]
}

export type Testimonial = {
  id: string
  quote_en: string
  quote_ja: string
  name_en: string
  name_ja: string
  role_en: string
  role_ja: string
}

export async function fetchTestimonials() {
  const { data, error } = await supabase
    .from('testimonials')
    .select('id, quote_en, quote_ja, name_en, name_ja, role_en, role_ja')
    .order('sort_order')
  if (error) throw error
  return (data ?? []) as Testimonial[]
}

// Empty array means the code is wrong, inactive or expired
export async function fetchMemberOffer(code: string) {
  const { data, error } = await supabase.rpc('get_member_offer', { p_code: code })
  if (error) throw error
  return (data ?? []) as MemberOfferRow[]
}
