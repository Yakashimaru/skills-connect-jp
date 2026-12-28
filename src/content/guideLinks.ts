// Topic pages for people searching for a specific service. Kept apart from
// their text (guides.ts) so the footer does not load all of it.
export const GUIDE_LINKS = [
  { path: '/english-lessons', en: 'Private English lessons', ja: 'プライベート英会話・英語レッスン' },
  { path: '/english-coaching', en: 'English coaching & mentorship', ja: '英語コーチング・メンターシップ' },
  { path: '/business-english', en: 'Business & executive English', ja: 'ビジネス英語・エグゼクティブ英語' },
  { path: '/business-networking', en: 'International business networking', ja: '国際ビジネス交流・人脈作り' },
  { path: '/international-events', en: 'International events & trips', ja: '国際カンファレンス・海外体験' },
  { path: '/family-office-networking', en: 'Family office & investor networking', ja: 'ファミリーオフィス・投資家との交流' },
  { path: '/faq', en: 'FAQ', ja: 'よくあるご質問' },
] as const

export type GuidePath = (typeof GUIDE_LINKS)[number]['path']

/** Topic pages that go deeper on each service, by its number on /services */
export const GUIDES_BY_PILLAR: Record<string, GuidePath[]> = {
  '01': ['/english-lessons', '/english-coaching', '/business-english'],
  '02': ['/english-coaching'],
  '03': ['/international-events'],
  '04': ['/business-networking', '/family-office-networking'],
}
