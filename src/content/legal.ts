import { useTranslation } from 'react-i18next'

// Terms, privacy policy and the notice required by Japan's Act on
// Specified Commercial Transactions (特定商取引法に基づく表記).
// Plain site copy; reviewed by the business before relying on it.

export const CONTACT_EMAIL = 'info.kaiyui@gmail.com'
export const EFFECTIVE_DATE = { en: '27 December 2026', ja: '2026年12月27日' }

export type LegalSection = { heading: string; body: string[] }
export type LegalDoc = { title: string; intro?: string; sections: LegalSection[] }
export type NoticeRow = [label: string, value: string]

type LegalContent = {
  footer: { terms: string; privacy: string; notice: string; contact: string }
  updated: string
  terms: LegalDoc
  privacy: LegalDoc
  notice: { title: string; intro: string; rows: NoticeRow[] }
}

const onRequest = {
  en: 'Disclosed without delay upon request by email.',
  ja: 'ご請求があった場合には、遅滞なく電子メールにて開示いたします。',
}

const en: LegalContent = {
  footer: {
    terms: 'Terms',
    privacy: 'Privacy',
    notice: 'Legal notice',
    contact: 'Contact',
  },
  updated: 'Last updated',

  terms: {
    title: 'Terms of Service',
    intro:
      'These terms apply to the coaching programmes, memberships and related services offered by NOW GLOBAL. By applying for or paying for any service, you agree to them.',
    sections: [
      {
        heading: '1. Services',
        body: [
          'NOW GLOBAL provides private English coaching, cultural and business guidance, and invitations to selected trips, conferences and networking events, as described on this website and at your consultation.',
          'Membership is by application. We may decline an application at our discretion.',
        ],
      },
      {
        heading: '2. Fees and payment',
        body: [
          'Fees are shown on this website or provided to you before payment. Payments are processed securely by Stripe; we do not see or store your full card details.',
          '3, 6 and 12-month programmes are paid in full, upfront, at the time of enrolment. The Private Membership is billed monthly until cancelled.',
          'International trips, conferences, flights, accommodation and other travel expenses are not included unless stated, and are confirmed with you separately.',
        ],
      },
      {
        heading: '3. No refunds',
        body: [
          'All fees, for every plan and service, are non-refundable once paid, including if you stop attending sessions or end your programme early.',
          'For the Private Membership, you may cancel future monthly payments by contacting us before your next billing date. Months already paid are not refunded.',
        ],
      },
      {
        heading: '4. Sessions and scheduling',
        body: [
          'Sessions are scheduled with you in advance. Please let us know as early as possible if you need to reschedule. Sessions missed without notice may be treated as used.',
          'Sessions included in a programme should be used within the programme period and do not carry over after it ends.',
        ],
      },
      {
        heading: '5. Events and travel',
        body: [
          'Invitations to trips, conferences and events are offered subject to availability and may change. Third-party events and travel are subject to the terms of their providers.',
        ],
      },
      {
        heading: '6. Members’ community',
        body: [
          'Members are expected to treat others with respect and to keep private any personal or business information shared within the community. We may end access for anyone who does not.',
        ],
      },
      {
        heading: '7. Liability',
        body: [
          'Coaching and introductions are provided to support your development. We do not guarantee any particular result, business outcome or investment return, and nothing we provide is financial, legal or tax advice.',
          'To the extent permitted by law, our total liability for any claim is limited to the fees you paid for the service concerned.',
        ],
      },
      {
        heading: '8. Changes',
        body: ['We may update these terms. The version published on this page at the time of your payment applies to that payment.'],
      },
      {
        heading: '9. Contact',
        body: [`Questions about these terms: ${CONTACT_EMAIL}`],
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy explains what personal information NOW GLOBAL collects and how it is used.',
    sections: [
      {
        heading: '1. What we collect',
        body: [
          'When you apply or book a consultation: your name, email address, phone number (optional), preferred dates and times, and anything you choose to tell us in your message.',
          'When you pay: Stripe processes your payment and shares with us your name, email address and payment status. We never receive your full card details.',
        ],
      },
      {
        heading: '2. How we use it',
        body: [
          'To respond to your application, arrange sessions, provide the services you paid for, send receipts and service messages, and meet our legal and accounting obligations.',
          'We do not sell your information or use it for third-party advertising.',
        ],
      },
      {
        heading: '3. Who we share it with',
        body: [
          'Service providers that help us run the business: Stripe (payments), Supabase (secure data storage) and Vercel (website hosting). They may process data outside Japan, under their own security and privacy commitments.',
          'Event partners only when you take part in an event that requires it, and only what is needed.',
        ],
      },
      {
        heading: '4. How long we keep it',
        body: ['For as long as needed to provide our services and as required for accounting and legal purposes, after which it is deleted.'],
      },
      {
        heading: '5. Your choices',
        body: [`You can ask to see, correct or delete your personal information at any time by emailing ${CONTACT_EMAIL}.`],
      },
    ],
  },

  notice: {
    title: 'Legal Notice',
    intro: 'Information provided under Japan’s Act on Specified Commercial Transactions.',
    rows: [
      ['Seller', 'NOW GLOBAL'],
      ['Person responsible', onRequest.en],
      ['Address', onRequest.en],
      ['Phone', onRequest.en],
      ['Email', CONTACT_EMAIL],
      ['Website', 'https://www.nowglobal.jp'],
      ['Prices', 'As shown on each service page or provided before payment. Initial consultation ¥10,000. Membership programmes from ¥60,000 per month.'],
      ['Additional costs', 'Travel, flights, accommodation, conference and event fees are charged separately. Internet and communication charges are borne by the customer.'],
      ['Payment method', 'Credit and debit card (processed by Stripe).'],
      ['Payment timing', '3, 6 and 12-month programmes: paid in full at enrolment. Private Membership: charged monthly. Consultation: paid when booking.'],
      ['Service start', 'Sessions are scheduled with you after payment is confirmed.'],
      ['Refunds and cancellation', 'Due to the nature of the services, fees are non-refundable once paid. Private Membership monthly payments can be stopped from the next billing date by contacting us beforehand.'],
    ],
  },
}

const ja: LegalContent = {
  footer: {
    terms: '利用規約',
    privacy: 'プライバシーポリシー',
    notice: '特定商取引法に基づく表記',
    contact: 'お問い合わせ',
  },
  updated: '最終更新日',

  terms: {
    title: '利用規約',
    intro:
      '本規約は、NOW GLOBALが提供するコーチングプログラム、メンバーシップおよび関連サービスに適用されます。サービスへのお申し込みまたはお支払いをもって、本規約に同意したものとみなします。',
    sections: [
      {
        heading: '1. サービス内容',
        body: [
          'NOW GLOBALは、本ウェブサイトおよびカウンセリングでご案内する内容に基づき、プライベート英語コーチング、文化・ビジネスに関するガイダンス、厳選された海外トリップ・カンファレンス・ネットワーキングイベントへのご招待を提供します。',
          'メンバーシップは審査制です。当方の判断により、お申し込みをお断りする場合があります。',
        ],
      },
      {
        heading: '2. 料金とお支払い',
        body: [
          '料金は本ウェブサイトに掲載、またはお支払い前にご案内します。お支払いはStripeにより安全に処理され、当方がカード情報の全体を閲覧・保存することはありません。',
          '3ヶ月・6ヶ月・12ヶ月プログラムは、ご入会時に全額を一括でお支払いいただきます。プライベートメンバーシップは、解約されるまで毎月請求されます。',
          '海外トリップ、カンファレンス、航空券、宿泊その他の渡航費は、記載がない限り料金に含まれず、別途ご確認のうえ手配いたします。',
        ],
      },
      {
        heading: '3. 返金について',
        body: [
          'すべてのプラン・サービスにおいて、お支払い後の返金はいたしません。セッションへの不参加やプログラムの途中終了の場合も同様です。',
          'プライベートメンバーシップは、次回請求日の前までにご連絡いただくことで、以降の月額のお支払いを停止できます。お支払い済みの月額は返金されません。',
        ],
      },
      {
        heading: '4. セッションと日程',
        body: [
          'セッションの日程は事前に調整いたします。日程の変更が必要な場合は、できるだけ早めにご連絡ください。ご連絡なく欠席されたセッションは、実施済みとして扱う場合があります。',
          'プログラムに含まれるセッションは、プログラム期間内にご利用ください。期間終了後への繰り越しはできません。',
        ],
      },
      {
        heading: '5. イベントと渡航',
        body: [
          '海外トリップ、カンファレンス、イベントへのご招待は、空き状況により内容が変更となる場合があります。第三者が主催するイベントや渡航手配には、各提供者の規約が適用されます。',
        ],
      },
      {
        heading: '6. メンバーコミュニティ',
        body: [
          'メンバーの皆さまには、他のメンバーへの敬意を持ち、コミュニティ内で共有された個人情報やビジネス情報を外部に漏らさないようお願いしております。これに反する場合、ご利用を停止することがあります。',
        ],
      },
      {
        heading: '7. 責任の範囲',
        body: [
          'コーチングおよびご紹介は、お客様の成長を支援するために提供するものであり、特定の成果、ビジネス上の結果、投資収益を保証するものではありません。また、金融・法律・税務に関する助言ではありません。',
          '法令で認められる範囲において、当方の責任は、当該サービスについてお支払いいただいた料金を上限とします。',
        ],
      },
      {
        heading: '8. 規約の変更',
        body: ['本規約は変更されることがあります。お支払い時点で本ページに掲載されている規約が、そのお支払いに適用されます。'],
      },
      {
        heading: '9. お問い合わせ',
        body: [`本規約に関するお問い合わせ：${CONTACT_EMAIL}`],
      },
    ],
  },

  privacy: {
    title: 'プライバシーポリシー',
    intro: '本ポリシーは、NOW GLOBALが取得する個人情報とその利用方法について説明するものです。',
    sections: [
      {
        heading: '1. 取得する情報',
        body: [
          'お申し込み・カウンセリングのご予約時：お名前、メールアドレス、電話番号（任意）、ご希望の日時、メッセージにご記入いただいた内容。',
          'お支払い時：決済はStripeが処理し、当方はお名前、メールアドレス、お支払い状況のみを受け取ります。カード情報の全体を受け取ることはありません。',
        ],
      },
      {
        heading: '2. 利用目的',
        body: [
          'お申し込みへのご返信、セッションの日程調整、ご購入いただいたサービスの提供、領収書やご案内の送付、法令・会計上の義務の履行のために利用します。',
          'お客様の情報を販売したり、第三者の広告に利用したりすることはありません。',
        ],
      },
      {
        heading: '3. 第三者への提供',
        body: [
          '事業運営に必要なサービス提供者（決済：Stripe、データ保管：Supabase、ウェブサイト運営：Vercel）に、必要な範囲で取り扱いを委託します。これらの事業者は、各社のセキュリティ・プライバシー基準のもと、日本国外でデータを処理する場合があります。',
          'イベントへのご参加に必要な場合に限り、必要な情報のみをイベント関係者に提供することがあります。',
        ],
      },
      {
        heading: '4. 保存期間',
        body: ['サービスの提供に必要な期間、および会計・法令上必要な期間保存し、その後削除します。'],
      },
      {
        heading: '5. 開示・訂正・削除のご請求',
        body: [`ご自身の個人情報の開示・訂正・削除をご希望の場合は、${CONTACT_EMAIL} までご連絡ください。`],
      },
    ],
  },

  notice: {
    title: '特定商取引法に基づく表記',
    intro: '特定商取引に関する法律第11条に基づき、以下のとおり表示いたします。',
    rows: [
      ['販売事業者', 'NOW GLOBAL'],
      ['運営責任者', onRequest.ja],
      ['所在地', onRequest.ja],
      ['電話番号', onRequest.ja],
      ['メールアドレス', CONTACT_EMAIL],
      ['ウェブサイト', 'https://www.nowglobal.jp'],
      ['販売価格', '各サービスページに記載、またはお支払い前にご案内する金額。初回カウンセリング ¥10,000、メンバーシップ 月額 ¥60,000〜。'],
      ['商品代金以外の必要料金', '渡航費、航空券、宿泊、カンファレンス・イベント参加費は別途必要です。インターネット接続料金・通信料金はお客様のご負担となります。'],
      ['お支払い方法', 'クレジットカード・デビットカード（Stripeによる決済）'],
      ['お支払い時期', '3ヶ月・6ヶ月・12ヶ月プログラム：ご入会時に一括。プライベートメンバーシップ：毎月。初回カウンセリング：ご予約時。'],
      ['サービスの提供時期', 'お支払い確認後、日程を調整のうえ開始いたします。'],
      ['返品・キャンセル', 'サービスの性質上、お支払い後の返金はいたしません。プライベートメンバーシップは、次回請求日の前までにご連絡いただくことで、以降のお支払いを停止できます。'],
    ],
  },
}

const content: Record<string, LegalContent> = { en, ja }

export function useLegalContent() {
  const { i18n } = useTranslation()
  const lang: 'en' | 'ja' = (i18n.resolvedLanguage ?? i18n.language ?? 'en').slice(0, 2) === 'ja' ? 'ja' : 'en'
  return { l: content[lang], lang }
}
