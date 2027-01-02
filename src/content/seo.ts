// Titles and descriptions shown in search results and link previews.
// Every page listed here is prerendered in both languages and added to the
// sitemap (see scripts/prerender.mjs).
import type { Lang } from '../lib/locale'

export const SITE_URL = 'https://www.nowglobal.jp'
export const SITE_NAME = 'NOW GLOBAL'
/** Japanese pages add the reading, because many people search in katakana */
export const SITE_NAME_BY_LANG = { en: SITE_NAME, ja: 'NOW GLOBAL（ナウグローバル）' }
/** Other spellings people search for, most common first */
export const SITE_NAME_ALIASES = ['ナウグローバル', 'ナウ・グローバル', 'Now Global', 'nowglobal.jp']

type Meta = { title: string; description: string }

export const SEO_PAGES = {
  '/': {
    en: {
      title: 'NOW GLOBAL | Executive English Coaching in Tokyo',
      description:
        'Private English coaching for business owners, entrepreneurs and executives, with personal mentorship, international experiences and global business networking.',
    },
    ja: {
      title: 'NOW GLOBAL（ナウグローバル）| 経営者のための英語コーチング',
      description:
        'NOW GLOBAL（ナウグローバル）は、経営者・起業家・役員のためのマンツーマン英語コーチング。パーソナルメンターシップ、海外体験、グローバルビジネスネットワーキングまでを支える審査制メンバーシップ。初回カウンセリングは東京で実施しています。',
    },
  },
  '/services': {
    en: {
      title: 'Business English Coaching & Mentorship | NOW GLOBAL',
      description:
        'Weekly one-to-one business English coaching, personal mentorship, curated overseas trips and invitations to global investment conferences and networking events.',
    },
    ja: {
      title: 'ビジネス英語コーチング・メンターシップ | NOW GLOBAL',
      description:
        '毎週のマンツーマン英語コーチング、パーソナルメンターシップ、厳選された海外トリップ、世界有数の投資カンファレンスや国際ネットワーキングイベントへのご招待をご紹介します。',
    },
  },
  '/philosophy': {
    en: {
      title: 'Our Philosophy: Beyond Language | NOW GLOBAL',
      description:
        'Busy leaders don’t need another English class. They need the confidence to walk into any room in the world, and the relationships that make the journey worthwhile.',
    },
    ja: {
      title: '私たちの理念：言葉を超えて、国境を越えて | NOW GLOBAL',
      description:
        '多忙なリーダーに必要なのは、もうひとつの英会話レッスンではありません。世界のどんな場にも臆せず臨める自信と、その旅を価値あるものにする人とのつながりです。',
    },
  },
  '/testimonials': {
    en: {
      title: 'Client Testimonials & Our Founder | NOW GLOBAL',
      description:
        'Read what our clients say about English coaching and mentorship with NOW GLOBAL, and meet the founder behind it.',
    },
    ja: {
      title: 'お客様の声・創業者紹介 | NOW GLOBAL 英語コーチング',
      description:
        'NOW GLOBALの英語コーチングとメンターシップを体験されたお客様の声と、創業者のプロフィールをご紹介します。',
    },
  },
  '/apply': {
    en: {
      title: 'Book a Private Consultation in Tokyo | NOW GLOBAL',
      description:
        'Membership is by application. Book a one-hour private consultation in Tokyo (¥10,000) to discuss your goals and the right English coaching programme for you.',
    },
    ja: {
      title: '個別カウンセリングのお申し込み（東京） | NOW GLOBAL',
      description:
        'ご入会は審査制です。東京での個別カウンセリング（1時間・¥10,000）にお申し込みいただき、目標と最適な英語コーチングプログラムについてご相談ください。',
    },
  },
  // Topic pages (text in guides.ts)
  '/english-lessons': {
    en: { title: 'Private English Lessons, Tokyo & Online | NOW GLOBAL', description: 'One-to-one English lessons for busy adults, in person or online. A personalised programme and a coach matched to your goals, for all levels.' },
    ja: { title: '大人のプライベート英会話・マンツーマン英語レッスン | NOW GLOBAL', description: '大人向けのプライベート英会話・マンツーマン英語レッスン。対面でもオンラインでも、初級から上級まで、お一人おひとりに合わせたプログラムとコーチをご用意します。' },
  },
  '/english-coaching': {
    en: { title: 'Personal English Coach & Mentorship | NOW GLOBAL', description: 'A private English coach and a trusted mentor for business owners and executives. Weekly one-to-one coaching, from ¥60,000 per month (excl. tax).' },
    ja: { title: '経営者の英語コーチング・パーソナルコーチ | NOW GLOBAL', description: '経営者・エグゼクティブのための英語コーチング。専属の英語パーソナルコーチとメンターが、毎週のマンツーマンセッションで伴走します。月額¥60,000〜（税抜）。' },
  },
  '/business-english': {
    en: { title: 'Business & Executive English Coaching | NOW GLOBAL', description: 'One-to-one business English for owners and executives: presentations, negotiation and conversation, in person or online around your schedule.' },
    ja: { title: 'ビジネス英語・エグゼクティブ英語コーチング | NOW GLOBAL', description: '経営者・役員のためのビジネス英語コーチング。ビジネス英会話、英語プレゼンテーション、交渉を、実際の会議や商談を題材にマンツーマンで学べます。' },
  },
  '/business-networking': {
    en: { title: 'International Business Networking in Japan | NOW GLOBAL', description: 'Meet international professionals in Japan and abroad. Invitations to networking events, a private members’ community and the English to build lasting ties.' },
    ja: { title: '国際ビジネス交流会・国際的な人脈作り | NOW GLOBAL', description: '国際ビジネス交流会へのご招待とメンバー限定コミュニティ。海外のプロフェッショナルとの人脈作りを、英語コーチングとともに支えます。日本で外国人と交流したい経営者の方へ。' },
  },
  '/international-events': {
    en: { title: 'International Business Conferences & Trips | NOW GLOBAL', description: 'Invitations to international business and investment conferences, and curated trips abroad with personal planning, for NOW GLOBAL members.' },
    ja: { title: '国際カンファレンス・海外ビジネスイベント | NOW GLOBAL', description: '国際的なビジネスカンファレンス・投資カンファレンスへのご招待と、個別に企画する海外体験。英語を実際に使う機会をメンバーの皆さまにご案内します。' },
  },
  '/family-office-networking': {
    en: { title: 'Family Office & Investor Networking, Japan | NOW GLOBAL', description: 'Opportunities for business owners in Japan to meet family office, private banking and tax professionals, with English coaching for those conversations.' },
    ja: { title: 'ファミリーオフィス・投資家との交流 | NOW GLOBAL', description: 'ファミリーオフィス、プライベートバンキング、税務の専門家とつながる機会を、日本の経営者・投資家の方へ。投資カンファレンスへのご招待と英語コーチングをご提供します。' },
  },
  '/faq': {
    en: { title: 'FAQ: Price, Lessons & How to Join | NOW GLOBAL', description: 'What NOW GLOBAL is, who it is for, how much it costs, where lessons take place and how to join. Clear answers to common questions.' },
    ja: { title: 'よくあるご質問：料金・レッスン・入会方法 | NOW GLOBAL', description: 'NOW GLOBALの料金、レッスンの受け方、必要な英語力、ご入会の流れなど、よくあるご質問にお答えします。' },
  },
  '/terms': {
    en: { title: 'Terms of Service | NOW GLOBAL', description: 'The terms that apply to NOW GLOBAL’s coaching programmes, memberships and related services.' },
    ja: { title: '利用規約 | NOW GLOBAL', description: 'NOW GLOBALのコーチングプログラム、メンバーシップおよび関連サービスに適用される利用規約です。' },
  },
  '/privacy': {
    en: { title: 'Privacy Policy | NOW GLOBAL', description: 'What personal information NOW GLOBAL collects, how it is used, and how to ask for access or deletion.' },
    ja: { title: 'プライバシーポリシー | NOW GLOBAL', description: 'NOW GLOBALが取得する個人情報、その利用目的、開示・削除のご請求方法についてご説明します。' },
  },
  '/legal': {
    en: { title: 'Legal Notice | NOW GLOBAL', description: 'NOW GLOBAL’s business disclosure under Japan’s Act on Specified Commercial Transactions.' },
    ja: { title: '特定商取引法に基づく表記 | NOW GLOBAL', description: '特定商取引に関する法律に基づくNOW GLOBALの表記です。販売価格、お支払い方法、返金・解約についてご確認いただけます。' },
  },
} satisfies Record<string, Record<Lang, Meta>>

export type SeoPath = keyof typeof SEO_PAGES
