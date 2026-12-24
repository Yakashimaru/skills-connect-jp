// Copy for the premium membership site.
// One object per language; add `ja` with the same shape and usePremiumContent()
// will pick it up automatically.
import { useTranslation } from 'react-i18next'

export type Programme = {
  id: '3m' | '6m' | '12m'
  tier: string
  name: string
  duration: string
  sessions: string
  recommended?: boolean
  features: string[]
}

export type Pillar = {
  number: string
  title: string
  summary: string
  points: string[]
}

const en = {
  nav: {
    philosophy: 'Philosophy',
    services: 'Services',
    membership: 'Membership',
    about: 'About',
    testimonials: 'Testimonials',
    experiences: 'Experiences',
    apply: 'Apply',
    menu: 'Menu',
    close: 'Close',
  },

  hero: {
    eyebrow: 'By application only',
    title: 'Grow beyond borders.',
    subtitle: 'Master English. Open doors to greater opportunities.',
    // Not shown on the page; used for the meta description only
    metaDescription:
      'A gateway to a bigger world, not another English school. Elite English coaching, personal mentorship, international experiences and global business networking.',
    primary: 'Book a consultation',
    secondary: 'Explore services',
  },

  statement: {
    eyebrow: 'Our purpose',
    title: 'A gateway to a bigger world, not another English school.',
    body:
      'We empower ambitious individuals to expand their horizons through English: to speak globally, think internationally and connect meaningfully.',
  },

  pillarsIntro: {
    eyebrow: 'Services',
    title: 'What we offer',
    metaDescription:
      'Elite English coaching, personal mentorship, international experiences and global business networking.',
  },

  pillars: [
    {
      number: '01',
      title: 'Elite English Coaching',
      summary: 'One-to-one coaching with carefully selected, high-calibre coaches, with personalised programmes for all levels.',
      points: [
        'Weekly private coaching',
        'Conversational and business English',
        'Presentation and negotiation skills',
        'Confidence in international communication and environments',
      ],
    },
    {
      number: '02',
      title: 'Personal Mentorship',
      summary:
        'A trusted mentor to help you navigate life’s challenges, explore diverse perspectives and gain valuable insights that inspire growth, new possibilities and opportunities.',
      points: [
        'Personal guidance and development',
        'Leadership and mindset',
        'Professional and personal life direction',
        'Broader perspectives through international exposure',
      ],
    },
    {
      number: '03',
      title: 'International Experience',
      summary:
        'Curated journeys abroad that bring language to life through immersive experiences, with personalised concierge planning and thoughtfully designed itineraries.',
      points: [
        'Curated overseas trips with personalised planning',
        'International lifestyle exposure',
        'Learning through real-world experiences',
        'Opportunities to explore new markets',
      ],
    },
    {
      number: '04',
      title: 'Global Business Networking',
      summary:
        'Invitations to leading global investment conferences and international networking events, connecting you with industry professionals across borders to broaden your perspectives and expand your business network.',
      points: [
        'Leading global investment conferences and major industry events',
        'International networking opportunities',
        'Connections with international professionals across family offices, private banking, tax advisory and more',
        'Exclusive access to the members’ community',
        'Private introductions to potential overseas buyers and strategic partners for business succession',
      ],
    },
  ] as Pillar[],

  audience: {
    title: 'Who it is for',
    body:
      'Designed for busy, ambitious individuals who value personal growth and global exposure to connect with the world. Our members include business owners, entrepreneurs, executives, public figures and future leaders.',
  },

  journeyIntro: {
    title: 'The membership journey',
  },

  journey: [
    {
      step: '01',
      title: 'Private consultation',
      highlight: '¥10,000',
      body: 'An initial consultation to understand your background, objectives and eligibility for membership.',
    },
    {
      step: '02',
      title: 'Choose your programme',
      highlight: 'From ¥60,000 / month (excl. tax)',
      body: 'Commit to a 3, 6 or 12-month programme shaped around your schedule and objectives.',
    },
    {
      step: '03',
      title: 'Coach matching',
      highlight: 'Personally matched',
      body: 'We match you with a coach suited to your personality, goals, industry and learning style.',
    },
    {
      step: '04',
      title: 'English coaching',
      highlight: 'Personalised programme',
      body:
        'Weekly sessions scheduled around your availability, with flexible in-person or online options from anywhere in the world.',
    },
    {
      step: '05',
      title: 'Exclusive community',
      highlight: 'Members only',
      body:
        'Connect with like-minded individuals and access curated overseas trips, international conferences and networking events.',
    },
  ],

  membershipIntro: {
    eyebrow: 'Membership',
    title: 'Our programmes',
    // Exact programme fees are not published; only this range is shown
    range: 'From ¥60,000',
    rangeSuffix: 'per month (excl. tax)',
    rangeNote: '3, 6 and 12-month programmes. Full details are shared at your private consultation.',
    heroBody:
      'From ¥60,000 per month (excl. tax). 3, 6 and 12-month programmes, with full details shared at your private consultation.',
    metaDescription: 'Membership programmes of 3, 6 or 12 months, from ¥60,000 per month (excl. tax).',
    recommended: 'Recommended',
    cta: 'Apply for this programme',
  },

  programmes: [
    {
      id: '3m',
      tier: '01 · Learn & Improve',
      name: 'Learn & Improve',
      duration: '3-month membership',
      sessions: '12 private sessions',
      features: [
        'Weekly private Elite English coaching',
        'Personalised learning programme',
        'Personal guidance and development',
      ],
    },
    {
      id: '6m',
      tier: '02 · Social & Connect',
      name: 'Social & Connect',
      duration: '6-month membership',
      sessions: '24 private sessions',
      recommended: true,
      features: [
        'Everything in the 3-month plan',
        'Curated international travel experiences',
        'Invitations to selected social gatherings and international events',
      ],
    },
    {
      id: '12m',
      tier: '03 · Global & Business',
      name: 'Global & Business',
      duration: '12-month membership',
      sessions: '48 private sessions',
      features: [
        'Everything in the 6-month plan',
        'Invitations to leading global investment conferences and major industry events',
        'Opportunities to connect with international professionals across family offices, private equity, venture capital, private banking, investment management and tax advisory',
        'Exclusive access to the members’ community',
      ],
    },
  ] as Programme[],

  addOns: {
    eyebrow: 'Additional services',
    title: 'Tailored to you',
    note:
      'International trips, conferences, flights and accommodation are arranged separately and confirmed with you before enrolment.',
    rows: [
      ['Initial consultation', '¥10,000'],
      ['Additional coaching', '¥30,000 / hour'],
      ['Private intensive coaching', 'Custom quotation'],
      ['International trips', 'Separate packages'],
      ['Business conferences', 'Separate fees'],
    ] as [string, string][],
  },

  philosophy: {
    eyebrow: 'Our philosophy',
    title: 'Beyond language. Beyond borders.',
    // Not shown on the page; used for the meta description only
    intro:
      'Busy leaders don’t need another English class. They need the confidence to walk into any room in the world, and the relationships that make the journey worthwhile.',
    principles: [
      {
        title: 'Transformation',
        body:
          'We measure success by your progress in life and business. The confidence to communicate, building meaningful connections, stepping into new opportunities and achieving more than you thought possible.',
      },
      {
        title: 'Exclusivity',
        body:
          'Membership is by application and consultation. This protects the quality of coaching and the calibre of the community every member is part of.',
      },
      {
        title: 'Experience',
        body:
          'Go beyond the classroom. Develop practical communication skills through real-life conversations and immersive international experiences.',
      },
      {
        title: 'Flexibility',
        body:
          'One focused hour a week, in person or online, wherever you are. The programme is built around your schedule, not the other way round.',
      },
    ],
  },

  testimonials: {
    title: 'Testimonials',
    body: 'The experiences of those who chose to grow beyond borders.',
    // Placeholder cards until real testimonials are provided
    placeholder: 'Placeholder',
    quote: 'A short quote from a client about their experience will appear here.',
    comingSoon: 'Testimonials will be published here shortly.',
    previous: 'Previous testimonial',
    next: 'Next testimonial',
    goTo: 'Show testimonial',
  },

  about: {
    title: 'About',
    heroTitle: 'About NOW GLOBAL',
    body:
      'NOW GLOBAL was founded to give ambitious individuals a gateway to a bigger world, through English, mentorship and international connections.',
    defaultTitle: 'Founder & Representative · Consultant',
    placeholderName: 'Profile coming soon',
    comingSoon: 'Our founder’s full profile will be introduced shortly.',
  },

  members: {
    eyebrow: 'Private access',
    title: 'Membership',
    codeLabel: 'Access code',
    submit: 'Enter',
    checking: 'Checking…',
    invalid: 'Incorrect code.',
    error: 'Something went wrong. Please try again.',
    pay: 'Proceed to payment',
    payLater: 'Payment details will be sent by email',
    secure: 'Secure payment by Stripe',
    exit: 'Close this page',
  },

  experiences: {
    eyebrow: 'Experiences',
    title: 'The world, as your classroom.',
    body:
      'Members are invited to selected trips, conferences and gatherings designed to put their English, and their ambitions, into practice.',
    note: 'Illustrative examples. Itineraries are curated each season and charged separately.',
    items: [
      {
        kind: 'Business trip',
        title: 'Singapore Leaders’ Week',
        body: 'Company visits, founder dinners and an introduction to Southeast Asia’s business hub.',
      },
      {
        kind: 'Conference',
        title: 'International Business Forum',
        body: 'Attend a major global conference as a delegation, with preparation sessions beforehand.',
      },
      {
        kind: 'Cultural immersion',
        title: 'London & Europe Immersion',
        body: 'Culture, cuisine and conversation, with meetings arranged around your industry.',
      },
      {
        kind: 'Networking',
        title: 'Members’ Evenings in Tokyo',
        body: 'Intimate gatherings with fellow members and international guests, held in English.',
      },
    ],
  },

  apply: {
    title: 'Apply',
    // Not shown on the page; used for the meta description only
    metaDescription:
      'Membership is by application. Apply for a private consultation to discuss your goals and the right programme.',
    form: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone',
      role: 'Title & organisation',
      profile: 'I am a…',
      profileOptions: [
        'Business owner',
        'Entrepreneur / founder',
        'Aspiring entrepreneur',
        'Public figure',
        'Professional / executive',
        'Company employee',
        'Other',
      ],
      programme: 'Programme of interest',
      programmeNote: 'This is a preference only. Your programme will be confirmed at your consultation.',
      undecided: 'Not sure yet',
      level: 'Current English level',
      levelOptions: ['Beginner', 'Intermediate', 'Advanced', 'Fluent'],
      goals: 'What would you like to achieve?',
      submit: 'Submit application',
      submitting: 'Submitting…',
      required: 'Field required',
      invalidEmail: 'Please enter a valid email address',
      error: 'Something went wrong. Please try again or contact us directly.',
      successTitle: 'Thank you.',
      successBody:
        'Your application has been received. Within two business days we will email you to confirm your consultation time, with a secure link to pay the ¥10,000 fee.',
      privacy: 'Your information is kept strictly confidential.',
    },
    schedule: {
      legend: 'Preferred consultation date',
      hint: 'Consultations are held in person in Tokyo. Choose up to two one-hour slots; all times are Japan time (JST).',
      first: 'First choice',
      second: 'Second choice (optional)',
      date: 'Date',
      time: 'Time',
      timeOptions: ['10:00–11:00', '11:00–12:00', '13:00–14:00', '14:00–15:00', '15:00–16:00', '16:00–17:00', '18:00–19:00', '19:00–20:00'],
    },
    payment: {
      legend: 'Consultation fee',
      item: 'Initial consultation',
      amount: '¥10,000',
      note: 'Paid in advance to confirm your booking.',
      button: 'Pay ¥10,000',
      soon: 'Online payment coming soon',
      secure: 'Secure payment by Stripe',
      interim: 'For now, submit your request and we will email you a secure payment link.',
      redirect: 'After submitting, you will be taken to Stripe to pay securely.',
      continue: 'Continue to payment',
      redirecting: 'Redirecting to payment…',
      paidTitle: 'Payment received.',
      paidBody:
        'Thank you. Your consultation fee has been paid and a receipt has been sent to your email. Within two business days we will email you to confirm your consultation time.',
    },
  },

  cta: {
    title: 'Exclusively by selection.',
    body: 'Begin with a private consultation.',
    button: 'Apply for membership',
  },

  footer: {
    tagline: 'Grow beyond borders.',
    explore: 'Explore',
    rights: 'All rights reserved.',
  },
}

export type PremiumContent = typeof en

const ja: PremiumContent = {
  nav: {
    philosophy: '理念',
    services: 'サービス',
    membership: 'メンバーシップ',
    about: '私たちについて',
    testimonials: 'お客様の声',
    experiences: '体験',
    apply: 'お申し込み',
    menu: 'メニュー',
    close: '閉じる',
  },

  hero: {
    eyebrow: '審査制メンバーシップ',
    title: '国境を越えて、成長する。',
    subtitle: '英語を極める。さらなる可能性への扉をひらく。',
    metaDescription:
      'より大きな世界への扉。ただの英会話スクールではありません。エリート英語コーチング、パーソナルメンターシップ、海外体験、グローバルビジネスネットワーキング。',
    primary: 'カウンセリングを予約',
    secondary: 'サービスを見る',
  },

  statement: {
    eyebrow: '私たちの目的',
    title: 'より大きな世界への扉。ただの英会話スクールではない。',
    body: '志ある方が英語を通じて視野を広げ、世界を舞台に語り、国際的な視点で考え、意味のあるつながりを築けるよう支えます。',
  },

  pillarsIntro: {
    eyebrow: 'サービス',
    title: 'サービス内容',
    metaDescription: 'エリート英語コーチング、パーソナルメンターシップ、海外体験、グローバルビジネスネットワーキング。',
  },

  pillars: [
    {
      number: '01',
      title: 'エリート英語コーチング',
      summary: '厳選された一流のコーチによるマンツーマンコーチング。あらゆるレベルに対応したパーソナルプログラムをご用意しています。',
      points: [
        '毎週のプライベートコーチング',
        '日常英会話とビジネス英語',
        'プレゼンテーション・交渉スキル',
        '国際的な場で自信を持ってコミュニケーションできる力',
      ],
    },
    {
      number: '02',
      title: 'パーソナルメンターシップ',
      summary:
        '信頼できるメンターとともに、人生の課題に向き合い、多様な視点に触れ、成長と新たな可能性・機会につながる気づきを得られます。',
      points: [
        'パーソナルガイダンスと自己成長',
        'リーダーシップとマインドセット',
        '仕事と人生の方向性',
        '国際経験を通じた視野の拡大',
      ],
    },
    {
      number: '03',
      title: '海外体験',
      summary:
        '現地での没入型の体験を通じて、英語を「生きた言葉」に。専属コンシェルジュが、お一人おひとりに合わせた旅程を丁寧にプランニングします。',
      points: [
        '個別プランニングによる厳選された海外トリップ',
        '国際的なライフスタイルに触れる機会',
        '実体験を通じた学び',
        '新たな市場を視察する機会',
      ],
    },
    {
      number: '04',
      title: 'グローバルビジネスネットワーキング',
      summary:
        '世界有数の投資カンファレンスや国際的なネットワーキングイベントへご招待。国境を越えて業界のプロフェッショナルとつながり、視野を広げ、ビジネスネットワークを拡大できます。',
      points: [
        '世界有数の投資カンファレンス・主要業界イベント',
        '国際的なネットワーキングの機会',
        'ファミリーオフィス、プライベートバンキング、税務アドバイザリーなど、海外のプロフェッショナルとのつながり',
        'メンバー限定コミュニティへのアクセス',
        '事業承継に向けた、海外の買い手候補・戦略的パートナーとの個別のご紹介',
      ],
    },
  ],

  audience: {
    title: '対象となる方',
    body:
      '自己成長と国際的な視野を大切にし、世界とつながりたいと願う、多忙で志の高い方のためのメンバーシップです。メンバーには、経営者、起業家、役員、著名人、そして次世代のリーダーが名を連ねます。',
  },

  journeyIntro: {
    title: 'メンバーシップの流れ',
  },

  journey: [
    {
      step: '01',
      title: '個別カウンセリング',
      highlight: '¥10,000',
      body: '初回カウンセリングにて、ご経歴や目標、ご入会の適性をお伺いします。',
    },
    {
      step: '02',
      title: 'プログラムの選択',
      highlight: '月額¥60,000〜（税抜）',
      body: 'ご予定と目標に合わせて、3ヶ月・6ヶ月・12ヶ月のプログラムからお選びいただきます。',
    },
    {
      step: '03',
      title: 'コーチのマッチング',
      highlight: 'お一人おひとりに合わせて',
      body: '性格、目標、業界、学習スタイルに合ったコーチをご紹介します。',
    },
    {
      step: '04',
      title: '英語コーチング',
      highlight: 'パーソナルプログラム',
      body: '毎週のセッションはご都合に合わせて日程を調整し、対面またはオンラインで、世界中どこからでも受講いただけます。',
    },
    {
      step: '05',
      title: '限定コミュニティ',
      highlight: 'メンバー限定',
      body: '志を同じくする方々とつながり、厳選された海外トリップ、国際カンファレンス、ネットワーキングイベントにご参加いただけます。',
    },
  ],

  membershipIntro: {
    eyebrow: 'メンバーシップ',
    title: 'プログラム',
    range: '¥60,000〜',
    rangeSuffix: '／月（税抜）',
    rangeNote: '3ヶ月・6ヶ月・12ヶ月のプログラム。詳細は個別カウンセリングにてご案内いたします。',
    heroBody: '月額¥60,000〜（税抜）。3ヶ月・6ヶ月・12ヶ月のプログラムをご用意しています。詳細は個別カウンセリングにてご案内いたします。',
    metaDescription: '3ヶ月・6ヶ月・12ヶ月のメンバーシッププログラム。月額¥60,000〜（税抜）。',
    recommended: 'おすすめ',
    cta: 'このプログラムに申し込む',
  },

  programmes: [
    {
      id: '3m',
      tier: '01 · 学ぶ・高める',
      name: '学ぶ・高める',
      duration: '3ヶ月メンバーシップ',
      sessions: 'プライベートセッション12回',
      features: [
        '毎週のエリート英語プライベートコーチング',
        'パーソナル学習プログラム',
        'パーソナルガイダンスと成長サポート',
      ],
    },
    {
      id: '6m',
      tier: '02 · 交流・つながる',
      name: '交流・つながる',
      duration: '6ヶ月メンバーシップ',
      sessions: 'プライベートセッション24回',
      recommended: true,
      features: [
        '3ヶ月プランのすべての内容',
        '厳選された海外トリップ',
        '交流会・国際イベントへのご招待',
      ],
    },
    {
      id: '12m',
      tier: '03 · グローバル・ビジネス',
      name: 'グローバル・ビジネス',
      duration: '12ヶ月メンバーシップ',
      sessions: 'プライベートセッション48回',
      features: [
        '6ヶ月プランのすべての内容',
        '世界有数の投資カンファレンス・主要業界イベントへのご招待',
        'ファミリーオフィス、プライベートエクイティ、ベンチャーキャピタル、プライベートバンキング、資産運用、税務アドバイザリーなど、海外のプロフェッショナルとつながる機会',
        'メンバー限定コミュニティへのアクセス',
      ],
    },
  ],

  addOns: {
    eyebrow: '追加サービス',
    title: 'あなたに合わせて',
    note: '海外トリップ、カンファレンス、航空券、宿泊は別途手配となり、ご入会前に内容をご確認いただきます。',
    rows: [
      ['初回カウンセリング', '¥10,000'],
      ['追加コーチング', '1時間 ¥30,000'],
      ['プライベート集中コーチング', '個別お見積もり'],
      ['海外トリップ', '別途パッケージ'],
      ['ビジネスカンファレンス', '別途料金'],
    ],
  },

  philosophy: {
    eyebrow: '私たちの理念',
    title: '言葉を超えて。国境を越えて。',
    intro:
      '多忙なリーダーに必要なのは、もうひとつの英会話レッスンではありません。世界のどんな場にも臆せず臨める自信と、その旅を価値あるものにする人とのつながりです。',
    principles: [
      {
        title: '変革',
        body:
          '人生とビジネスにおける前進こそが、私たちの考える成果です。自信を持って伝える力、意味のあるつながりを築くこと、新たな機会へ踏み出すこと、そして想像以上の成果を手にすること。',
      },
      {
        title: '厳選',
        body:
          'ご入会は、お申し込みとカウンセリングを経て決定いたします。コーチングの質と、コミュニティの品格を守るためです。',
      },
      {
        title: '体験',
        body:
          '教室の枠を越えて。実践的な会話と没入型の海外体験を通じて、生きたコミュニケーション力を磨きます。',
      },
      {
        title: '柔軟性',
        body: '週に一度、集中した60分を対面またはオンラインで。世界中どこからでも受講いただけます。プログラムはご予定に合わせて柔軟に調整いたします。',
      },
    ],
  },

  testimonials: {
    title: 'お客様の声',
    body: '国境を越えて成長する道を選ばれた方々の声。',
    placeholder: '掲載準備中',
    quote: 'お客様の体験談をこちらに掲載予定です。',
    comingSoon: 'お客様の声は近日公開予定です。',
    previous: '前のお客様の声',
    next: '次のお客様の声',
    goTo: 'お客様の声を表示',
  },

  about: {
    title: '私たちについて',
    heroTitle: 'NOW GLOBALについて',
    body:
      'NOW GLOBALは、英語、メンターシップ、そして国際的なつながりを通じて、志ある方に、より大きな世界への扉を開くために生まれました。',
    defaultTitle: '創業者・代表／コンサルタント',
    placeholderName: 'プロフィール準備中',
    comingSoon: '代表の詳しいプロフィールは近日公開予定です。',
  },

  members: {
    eyebrow: '限定公開',
    title: 'メンバーシップ',
    codeLabel: 'アクセスコード',
    submit: '開く',
    checking: '確認中…',
    invalid: 'コードが正しくありません。もう一度ご入力ください。',
    error: 'エラーが発生しました。もう一度お試しください。',
    pay: 'お支払いへ進む',
    payLater: 'お支払い方法はメールにてご案内します',
    secure: 'Stripeによる安全な決済',
    exit: 'ページを閉じる',
  },

  experiences: {
    eyebrow: '体験',
    title: '世界を、あなたの教室に。',
    body: '英語とご自身の志を実践に移す場として、厳選したトリップ、カンファレンス、交流の場へメンバーの皆様をご招待いたします。',
    note: '掲載内容はイメージです。旅程はシーズンごとに企画し、別途料金となります。',
    items: [
      {
        kind: 'ビジネストリップ',
        title: 'シンガポール・リーダーズウィーク',
        body: '企業訪問、創業者とのディナー、そして東南アジアのビジネスハブへのご案内。',
      },
      {
        kind: 'カンファレンス',
        title: '国際ビジネスフォーラム',
        body: '事前準備セッションを経て、代表団として主要な国際カンファレンスに参加します。',
      },
      {
        kind: '文化体験',
        title: 'ロンドン＆ヨーロッパ・イマージョン',
        body: '文化、食、会話。あなたの業界に合わせたミーティングもご用意します。',
      },
      {
        kind: 'ネットワーキング',
        title: '東京メンバーズイブニング',
        body: 'メンバーと海外からのゲストが集う、英語で過ごす少人数の集まり。',
      },
    ],
  },

  apply: {
    title: 'お申し込み',
    metaDescription: 'ご入会は審査制です。個別カウンセリングにお申し込みいただき、目標と最適なプログラムについてご相談ください。',
    form: {
      name: 'お名前',
      email: 'メールアドレス',
      phone: '電話番号',
      role: '役職・ご所属',
      profile: 'ご職業',
      profileOptions: ['経営者', '起業家・創業者', '起業準備中', '著名人・公人', '専門職・役員', '会社員', 'その他'],
      programme: 'ご希望のプログラム',
      programmeNote: 'ご希望として承ります。プログラムはカウンセリングにて決定いたします。',
      undecided: '未定',
      level: '現在の英語レベル',
      levelOptions: ['初級', '中級', '上級', 'ネイティブレベル'],
      goals: '達成したいこと',
      submit: '申し込む',
      submitting: '送信中…',
      required: '必須項目です',
      invalidEmail: '正しいメールアドレスをご入力ください',
      error: '送信に失敗しました。もう一度お試しいただくか、直接お問い合わせください。',
      successTitle: 'ありがとうございます。',
      successBody: 'お申し込みを受け付けました。2営業日以内に、カウンセリング日時のご案内と¥10,000のお支払いリンクをメールでお送りします。',
      privacy: 'いただいた情報は厳重に管理いたします。',
    },
    schedule: {
      legend: 'カウンセリングのご希望日時',
      hint: 'カウンセリングは東京にて対面で実施いたします。1時間枠で第2希望までお選びください（時間はすべて日本時間）。',
      first: '第1希望',
      second: '第2希望（任意）',
      date: '日付',
      time: '時間',
      timeOptions: ['10:00〜11:00', '11:00〜12:00', '13:00〜14:00', '14:00〜15:00', '15:00〜16:00', '16:00〜17:00', '18:00〜19:00', '19:00〜20:00'],
    },
    payment: {
      legend: 'カウンセリング料金',
      item: '初回カウンセリング',
      amount: '¥10,000',
      note: 'ご予約確定のため、事前にお支払いいただきます。',
      button: '¥10,000をお支払い',
      soon: 'オンライン決済は近日対応予定',
      secure: 'Stripeによる安全な決済',
      interim: '現在は、お申し込み後に安全なお支払いリンクをメールでお送りします。',
      redirect: '送信後、Stripeの安全な決済ページへ移動します。',
      continue: 'お支払いへ進む',
      redirecting: '決済ページへ移動中…',
      paidTitle: 'お支払いが完了しました。',
      paidBody:
        'ありがとうございます。カウンセリング料金のお支払いを確認し、領収書をメールでお送りしました。2営業日以内に、カウンセリング日時の確定についてご連絡いたします。',
    },
  },

  cta: {
    title: '厳選された方のためのメンバーシップ。',
    body: 'まずは個別カウンセリングから。',
    button: 'メンバーシップに申し込む',
  },

  footer: {
    tagline: '国境を越えて、成長する。',
    explore: 'メニュー',
    rights: 'All rights reserved.',
  },
}

const content: Record<string, PremiumContent> = { en, ja }

export const PREMIUM_LANGS = [
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
] as const

export function usePremiumContent(): PremiumContent {
  const { i18n } = useTranslation()
  const lang = (i18n.resolvedLanguage ?? i18n.language ?? 'en').slice(0, 2)
  return content[lang] ?? en
}
