// Titles and descriptions shown in search results and link previews.
// Every page listed here is prerendered in both languages and added to the
// sitemap (see scripts/prerender.mjs).
import type { Lang } from '../lib/locale'

export const SITE_URL = 'https://www.nowglobal.jp'
export const SITE_NAME = 'NOW GLOBAL'

type Meta = { title: string; description: string }

export const SEO_PAGES = {
  '/': {
    en: {
      title: 'Executive English Coaching in Tokyo | NOW GLOBAL',
      description:
        'Private English coaching for business owners, entrepreneurs and executives, with personal mentorship, international experiences and global business networking.',
    },
    ja: {
      title: '経営者・エグゼクティブのための英語コーチング | NOW GLOBAL',
      description:
        '経営者・起業家・役員のためのマンツーマン英語コーチング。パーソナルメンターシップ、海外体験、グローバルビジネスネットワーキングまで支える、東京発の審査制メンバーシップです。',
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
      title: 'Client Testimonials | NOW GLOBAL',
      description:
        'Read what our clients say about their English coaching and mentorship with NOW GLOBAL, and how they chose to grow beyond borders.',
    },
    ja: {
      title: 'お客様の声 | NOW GLOBAL 英語コーチング',
      description:
        'NOW GLOBALの英語コーチングとメンターシップを体験されたお客様の声をご紹介します。国境を越えて成長する道を選ばれた方々の体験談です。',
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
  '/terms': {
    en: { title: 'Terms of Service | NOW GLOBAL', description: 'The terms that apply to NOW GLOBAL’s coaching programmes, memberships and related services.' },
    ja: { title: '利用規約 | NOW GLOBAL', description: 'NOW GLOBALのコーチングプログラム、メンバーシップおよび関連サービスに適用される利用規約です。' },
  },
  '/privacy': {
    en: { title: 'Privacy Policy | NOW GLOBAL', description: 'What personal information NOW GLOBAL collects, how it is used, and how to ask for access or deletion.' },
    ja: { title: 'プライバシーポリシー | NOW GLOBAL', description: 'NOW GLOBALが取得する個人情報、その利用目的、開示・削除のご請求方法についてご説明します。' },
  },
  '/legal': {
    en: { title: 'Legal Notice (Specified Commercial Transactions Act) | NOW GLOBAL', description: 'NOW GLOBAL’s business disclosure under Japan’s Act on Specified Commercial Transactions.' },
    ja: { title: '特定商取引法に基づく表記 | NOW GLOBAL', description: '特定商取引に関する法律に基づくNOW GLOBALの表記です。販売価格、お支払い方法、返金・解約についてご確認いただけます。' },
  },
} satisfies Record<string, Record<Lang, Meta>>

export type SeoPath = keyof typeof SEO_PAGES
