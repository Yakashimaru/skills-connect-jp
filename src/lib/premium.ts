import { supabase } from './supabase'

export type SiteProfile = {
  id: string
  name_en: string
  name_ja: string
  title_en: string
  title_ja: string
  bio_en: string
  bio_ja: string
  photo_url: string | null
}

export type MemberOfferRow = {
  programme_id: '3m' | '6m' | '12m'
  price_en: string
  price_ja: string
  payment_link: string | null
}

export async function fetchSiteProfiles() {
  const { data, error } = await supabase
    .from('site_profiles')
    .select('id, name_en, name_ja, title_en, title_ja, bio_en, bio_ja, photo_url')
    .order('sort_order')
  if (error) throw error
  return (data ?? []) as SiteProfile[]
}

// Empty array means the code is wrong, inactive or expired
export async function fetchMemberOffer(code: string) {
  const { data, error } = await supabase.rpc('get_member_offer', { p_code: code })
  if (error) throw error
  return (data ?? []) as MemberOfferRow[]
}
