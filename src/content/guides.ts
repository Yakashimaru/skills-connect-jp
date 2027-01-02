// Text of the topic pages. Search engines and AI assistants quote these, so
// every statement must match the services, prices and terms on the rest of the
// site. NOW GLOBAL introduces members to finance professionals; it does not
// give investment, legal or tax advice, and the text must never suggest so.
import type { Lang } from '../lib/locale'
import type { GuidePath } from './guideLinks'

export type Faq = { q: string; a: string }
export type Guide = {
  h1: string
  intro: string
  sections: { heading: string; body: string[]; points?: string[] }[]
  faq: Faq[]
}

export const GUIDES: Record<GuidePath, Record<Lang, Guide>> = {
  '/english-lessons': {
    en: {
      h1: 'Private English lessons for adults',
      intro:
        'NOW GLOBAL offers one-to-one English lessons for busy adults, in person or online. Each programme is built around your work, your goals and your schedule.',
      sections: [
        {
          heading: 'One-to-one, never in a group',
          body: [
            'Every session is private. You speak for most of the hour, on subjects you will actually use: a client meeting, a dinner with overseas guests, a trip abroad.',
            'All levels are welcome, from beginners returning to English after many years to fluent speakers who want more polish.',
          ],
        },
        {
          heading: 'How we differ from an English conversation school',
          body: ['A typical English conversation school follows a set textbook with whichever teacher is available. We work differently.'],
          points: [
            'You are matched with one coach who suits your personality, goals, industry and learning style',
            'The programme is written for you, not taken from a fixed course',
            'Lessons connect to real use: international events, overseas trips and a members’ community',
            'Membership is by application, following a private consultation',
          ],
        },
        {
          heading: 'Online or in person',
          body: [
            'One focused hour a week, at a time arranged around you. Take lessons online from anywhere in the world, meet in person, or combine the two.',
          ],
        },
      ],
      faq: [
        { q: 'Can a beginner join?', a: 'Yes. Programmes are personalised for all levels, including beginners. Your current level is discussed at the first consultation.' },
        { q: 'Are online English lessons available?', a: 'Yes. Weekly sessions can be held online from anywhere in the world, or in person. The initial consultation is held in person in Tokyo.' },
        { q: 'How long are the programmes?', a: 'Programmes run for 3, 6 or 12 months, with 12, 24 or 48 private sessions.' },
      ],
    },
    ja: {
      h1: '大人のためのプライベート英会話・英語レッスン',
      intro:
        'NOW GLOBALは、多忙な大人の方に向けたマンツーマンの英語レッスンを、対面またはオンラインで提供しています。お仕事、目標、ご予定に合わせて、お一人おひとりにプログラムをお作りします。',
      sections: [
        {
          heading: 'すべてマンツーマンの個人レッスン',
          body: [
            'グループレッスンはありません。商談、海外からのお客様との会食、海外渡航など、実際に英語を使う場面を題材に、ご自身が話す時間を中心に進めます。',
            '久しぶりに英会話を学び直す初級の方から、さらに表現を磨きたい上級の方まで、あらゆるレベルに対応しています。',
          ],
        },
        {
          heading: '一般的な英会話スクールとの違い',
          body: ['一般的な英会話スクールでは、決まったテキストに沿って、その都度担当できる講師と学ぶ形が多く見られます。NOW GLOBALの進め方は異なります。'],
          points: [
            '性格、目標、業界、学習スタイルに合ったコーチをご紹介',
            '既成のコースではなく、お一人おひとりに合わせたプログラム',
            '国際イベント、海外トリップ、メンバーコミュニティなど、英語を実際に使う場とのつながり',
            '個別カウンセリングを経てご入会いただく審査制',
          ],
        },
        {
          heading: 'オンライン英会話でも、対面でも',
          body: ['週に一度、集中した60分。日程はご都合に合わせて調整します。世界中どこからでもオンラインで受講でき、対面のレッスンと組み合わせることもできます。'],
        },
      ],
      faq: [
        { q: '英語初心者でも受講できますか？', a: 'はい。初級の方を含め、あらゆるレベルに合わせたプログラムをご用意しています。現在のレベルは初回カウンセリングでお伺いします。' },
        { q: 'オンラインで英語レッスンを受けられますか？', a: 'はい。毎週のセッションは、世界中どこからでもオンラインで受講いただけます。対面も可能です。初回カウンセリングは東京にて対面で実施しています。' },
        { q: '受講期間はどのくらいですか？', a: '3ヶ月・6ヶ月・12ヶ月のプログラムがあり、プライベートセッションはそれぞれ12回・24回・48回です。' },
      ],
    },
  },

  '/english-coaching': {
    en: {
      h1: 'English coaching with personal mentorship',
      intro:
        'NOW GLOBAL pairs you with a private English coach and a trusted mentor. You build your English and, alongside it, the confidence and direction to use it.',
      sections: [
        {
          heading: 'What a personal English coach does',
          body: ['A teacher explains English. A coach looks at where you want to go and plans how your English will take you there.'],
          points: [
            'A learning programme shaped around your objectives',
            'Weekly private sessions with a coach chosen for you',
            'Practice in conversation, presentations and negotiation',
            'Confidence in international settings',
          ],
        },
        {
          heading: 'Mentorship beyond language',
          body: [
            'Many of our members lead a business or a team, and few people around them can offer an outside view. Our mentorship gives you a trusted person to think with.',
            'Sessions can cover leadership and mindset, professional and personal direction, and the broader perspective that comes from international experience.',
          ],
        },
        {
          heading: 'Who it suits',
          body: ['Business owners, entrepreneurs, executives, public figures and future leaders who want steady, personal support rather than a short, intensive course.'],
        },
      ],
      faq: [
        { q: 'What is the difference between English coaching and English lessons?', a: 'Lessons focus on the language itself. Coaching starts from your goals, plans a programme around them and supports you as you use English in real situations. Our membership includes both, one-to-one.' },
        { q: 'How is my coach chosen?', a: 'After your consultation we match you with a coach suited to your personality, goals, industry and learning style.' },
        { q: 'How much does English coaching cost?', a: 'Membership programmes start from ¥60,000 per month (excl. tax). The initial private consultation is ¥10,000.' },
      ],
    },
    ja: {
      h1: '英語コーチングとパーソナルメンターシップ',
      intro:
        'NOW GLOBALでは、専属の英語パーソナルコーチと信頼できるメンターが、お一人おひとりに寄り添います。英語力とともに、それを活かす自信と方向性を育みます。',
      sections: [
        {
          heading: '英語パーソナルコーチの役割',
          body: ['英語を教えるだけでなく、目指す姿から逆算して、英語をどう身につけ、どう使うかを一緒に計画するのがコーチの役割です。'],
          points: [
            '目標に合わせたパーソナル学習プログラム',
            'お一人おひとりに合わせてご紹介するコーチとの毎週の個別セッション',
            '会話、プレゼンテーション、交渉の実践練習',
            '国際的な場で自信を持って話せる力',
          ],
        },
        {
          heading: '語学を超えたメンターシップ',
          body: [
            '経営者やリーダーの立場になるほど、率直に相談できる相手は限られてきます。パーソナルメンターは、外からの視点をもって、ともに考える存在です。',
            'リーダーシップとマインドセット、仕事と人生の方向性、国際経験を通じた視野の拡大など、幅広いテーマを扱います。',
          ],
        },
        {
          heading: 'このような方に',
          body: ['短期集中の講座よりも、継続的で個別のサポートを求める経営者、起業家、役員、著名人、そして次世代のリーダーの方に適しています。'],
        },
      ],
      faq: [
        { q: '英語コーチングと英会話レッスンの違いは何ですか？', a: '英会話レッスンは言葉そのものの練習が中心です。英語コーチングは目標から出発し、学習計画を立て、実際に英語を使う場面まで伴走します。NOW GLOBALのメンバーシップでは、その両方をマンツーマンで受けられます。' },
        { q: 'コーチはどのように決まりますか？', a: 'カウンセリングの後、性格、目標、業界、学習スタイルに合ったコーチをご紹介します。' },
        { q: '英語コーチングの料金はいくらですか？', a: 'メンバーシップは月額¥60,000〜（税抜）です。初回の個別カウンセリングは¥10,000です。' },
      ],
    },
  },

  '/business-english': {
    en: {
      h1: 'Business and executive English coaching',
      intro:
        'Private business English coaching for people whose words carry weight: owners, executives and entrepreneurs who meet, present and negotiate across borders.',
      sections: [
        {
          heading: 'English for the situations you face',
          body: ['We work from your real calendar. If you have an overseas meeting next month, that meeting becomes the lesson.'],
          points: [
            'Business conversation, from first introductions to dinner',
            'Presentations: structure, delivery and handling questions',
            'Negotiation: stating a position clearly and politely',
            'Communicating with confidence in international environments',
          ],
        },
        {
          heading: 'Executive English is about presence',
          body: [
            'At senior level, vocabulary is rarely the main problem. What matters is being concise, sounding calm and building trust in a second language. One-to-one coaching allows direct feedback that is hard to receive in a group.',
          ],
        },
        {
          heading: 'Made for a full schedule',
          body: ['One hour a week, in person or online from wherever you are working, arranged around your commitments.'],
        },
      ],
      faq: [
        { q: 'Who is executive English coaching for?', a: 'Business owners, entrepreneurs, executives and professionals who use English with overseas clients, partners or teams, or who plan to.' },
        { q: 'Can I prepare for a specific presentation or meeting?', a: 'Yes. Presentation and negotiation skills are part of the coaching, and your sessions can be built around upcoming events.' },
        { q: 'Can I continue while travelling for work?', a: 'Yes. Sessions can be held online from anywhere in the world and are scheduled around your availability.' },
      ],
    },
    ja: {
      h1: 'ビジネス英語・エグゼクティブ英語コーチング',
      intro:
        '国境を越えて会い、語り、交渉する経営者・役員・起業家のための、マンツーマンのビジネス英語コーチングです。',
      sections: [
        {
          heading: '実際の場面から学ぶビジネス英会話',
          body: ['教材ではなく、ご自身の予定から始めます。来月に海外との会議があれば、その会議がレッスンの題材になります。'],
          points: [
            '初対面の挨拶から会食まで、ビジネス英会話',
            '英語プレゼンテーションの構成、話し方、質疑応答',
            '立場を明確に、かつ丁寧に伝える交渉',
            '国際的な環境で自信を持って伝える英語コミュニケーション',
          ],
        },
        {
          heading: 'エグゼクティブ英語に求められるもの',
          body: [
            '経営層の英語で課題になるのは、語彙の量だけではありません。簡潔に話すこと、落ち着いて伝えること、第二言語で信頼を築くことが大切です。マンツーマンだからこそ、グループでは得にくい率直なフィードバックをお伝えできます。',
          ],
        },
        {
          heading: '多忙な方のためのスケジュール',
          body: ['週に一度の60分。対面、または出張先からのオンラインで、ご予定に合わせて調整します。'],
        },
      ],
      faq: [
        { q: 'エグゼクティブ英語コーチングはどのような人に向いていますか？', a: '海外の顧客、パートナー、チームと英語でやり取りをしている、またはこれから始める経営者、起業家、役員、専門職の方に向いています。' },
        { q: '特定のプレゼンテーションや会議の準備はできますか？', a: 'はい。プレゼンテーションと交渉のスキルはコーチングに含まれており、今後のご予定に合わせてセッションを組み立てられます。' },
        { q: '出張中も続けられますか？', a: 'はい。世界中どこからでもオンラインで受講でき、日程はご都合に合わせて調整します。' },
      ],
    },
  },

  '/business-networking': {
    en: {
      h1: 'International business networking from Japan',
      intro:
        'NOW GLOBAL members are invited to international networking events and introduced to professionals across borders, with the English to make each conversation count.',
      sections: [
        {
          heading: 'Building an international network',
          body: ['Exchanging business cards is easy. Following up in English, months later, is where most connections fade. We support both sides: the introduction and the language.'],
          points: [
            'Invitations to international networking events',
            'A private community of like-minded members',
            'Opportunities to meet experts in family offices, private banking and tax advisory',
            'Introductions to potential overseas buyers and strategic partners for business succession',
          ],
        },
        {
          heading: 'Meeting international people in Japan',
          body: [
            'If you live in Japan and want to connect with people from other countries, the setting matters. Ours are professional and social gatherings among members and international guests, not casual language exchanges or dating events.',
          ],
        },
        {
          heading: 'Looking at overseas markets',
          body: [
            'For owners considering business abroad, our curated trips offer a chance to explore new markets in person. We provide coaching, introductions and experiences. We are not a consulting firm and do not handle company formation, visas or legal procedures.',
          ],
        },
      ],
      faq: [
        { q: 'Do I need fluent English to attend networking events?', a: 'No. Members join at all levels, and your coaching can prepare you for the conversations you expect to have.' },
        { q: 'Can I attend events without becoming a member?', a: 'Our invitations and community are for members. Membership starts with a private consultation in Tokyo.' },
        { q: 'Do you help with business succession?', a: 'We can introduce members to potential overseas buyers and strategic partners. We do not provide legal, tax or financial advice, and we do not guarantee a result.' },
      ],
    },
    ja: {
      h1: '国際ビジネス交流と、国境を越えた人脈作り',
      intro:
        'NOW GLOBALのメンバーは、国際的なネットワーキングイベントへのご招待や、海外のプロフェッショナルとつながる機会を得られます。その場で活きる英語力も、あわせて磨きます。',
      sections: [
        {
          heading: '国際的な人脈作りを、英語とともに',
          body: ['ビジネス交流会で名刺を交換することは難しくありません。難しいのは、その後も英語で関係を続けることです。私たちは、出会いの場と、続けるための英語の両方を支えます。'],
          points: [
            '国際的なネットワーキングイベントへのご招待',
            '志を同じくする方々が集うメンバー限定コミュニティ',
            'ファミリーオフィス、プライベートバンキング、税務アドバイザリーの専門家とつながる機会',
            '事業承継に向けた、海外の買い手候補・戦略的パートナーのご紹介',
          ],
        },
        {
          heading: '日本で外国人と出会い、交流するには',
          body: [
            '日本にいながら海外の方とつながりたい場合、どのような場を選ぶかが大切です。私たちがご案内するのは、メンバーと海外からのゲストが集うビジネス・社交の場であり、気軽な言語交換会や婚活・出会いを目的とした集まりではありません。',
          ],
        },
        {
          heading: 'グローバルビジネス・海外進出をお考えの方へ',
          body: [
            '海外での事業を検討される経営者の方には、厳選された海外トリップを通じて、新たな市場を現地で視察する機会があります。私たちが提供するのは、コーチング、ご紹介、そして体験です。コンサルティング会社ではないため、法人設立、ビザ、法的手続きの代行は行っておりません。',
          ],
        },
      ],
      faq: [
        { q: '国際交流会に参加するには、流暢な英語が必要ですか？', a: 'いいえ。あらゆるレベルの方にご入会いただけます。想定される会話に向けて、コーチングで準備することもできます。' },
        { q: '会員にならずにイベントだけ参加できますか？', a: 'イベントへのご招待とコミュニティは、メンバーの方が対象です。ご入会は、東京での個別カウンセリングから始まります。' },
        { q: '事業承継の相談はできますか？', a: '海外の買い手候補や戦略的パートナーをメンバーにご紹介することが可能です。法律・税務・金融に関する助言は行っておらず、成果を保証するものではありません。' },
      ],
    },
  },

  '/international-events': {
    en: {
      h1: 'International conferences and overseas experiences',
      intro:
        'Members are invited to international business and investment conferences, and to curated trips abroad where English becomes something you live, not something you study.',
      sections: [
        {
          heading: 'Conferences and business events',
          body: ['We invite members to leading investment conferences and international networking events. Coaching beforehand helps you introduce yourself, follow the discussion and ask the question you came to ask.'],
        },
        {
          heading: 'Curated trips, not package tours',
          body: ['Our journeys abroad are planned personally, with thoughtful itineraries and concierge support.'],
          points: [
            'Immersive experiences that put your English to use',
            'Exposure to international lifestyles and culture',
            'Opportunities to explore new markets',
            'Planning that reflects your interests',
          ],
        },
        {
          heading: 'How costs work',
          body: ['Travel, flights, accommodation, conference and event fees are separate from membership. Details are confirmed with you before anything is arranged.'],
        },
      ],
      faq: [
        { q: 'Are conference and travel costs included in membership?', a: 'No. Flights, accommodation, conference and event fees are charged separately and confirmed with you in advance.' },
        { q: 'Which conferences can members attend?', a: 'Invitations vary with the season and availability. Current opportunities are shared at your consultation and with members directly.' },
        { q: 'Is this a travel agency?', a: 'No. NOW GLOBAL is a membership centred on English coaching. Trips are curated experiences for members, and arrangements made by third parties follow their own terms.' },
      ],
    },
    ja: {
      h1: '国際カンファレンスと海外体験',
      intro:
        '国際的なビジネス・投資カンファレンスへのご招待と、厳選された海外トリップ。英語を「学ぶもの」から「使うもの」へと変える体験を、メンバーの皆さまにご案内しています。',
      sections: [
        {
          heading: 'ビジネスカンファレンス・国際ビジネスイベント',
          body: ['有力な投資カンファレンスや国際的なネットワーキングイベントへメンバーをご招待します。事前のコーチングで、自己紹介、議論の理解、質問の仕方まで準備して臨めます。'],
        },
        {
          heading: 'パッケージツアーではない、海外体験',
          body: ['海外トリップは、お一人おひとりに合わせて旅程を丁寧にプランニングし、コンシェルジュがサポートします。'],
          points: [
            '英語を実際に使う没入型の体験',
            '国際的なライフスタイルや文化に触れる機会',
            '新たな市場を視察する機会',
            'ご関心に合わせた個別プランニング',
          ],
        },
        {
          heading: '費用について',
          body: ['渡航費、航空券、宿泊、カンファレンス・イベント参加費は、メンバーシップ料金とは別途必要です。手配の前に、内容をご確認いただきます。'],
        },
      ],
      faq: [
        { q: 'カンファレンスや海外トリップの費用は会費に含まれますか？', a: 'いいえ。航空券、宿泊、カンファレンス・イベント参加費は別途となり、事前に内容をご確認いただきます。' },
        { q: 'どのようなカンファレンスに参加できますか？', a: 'ご案内する内容は、時期や空き状況により異なります。最新の情報は、カウンセリングの際、またはメンバーの方へ直接お伝えしています。' },
        { q: '旅行会社ですか？', a: 'いいえ。NOW GLOBALは英語コーチングを中心としたメンバーシップです。海外トリップはメンバー向けの体験としてご案内しており、第三者による手配には各提供者の規約が適用されます。' },
      ],
    },
  },

  '/family-office-networking': {
    en: {
      h1: 'Family office and investor networking',
      intro:
        'For business owners and investors in Japan who want to meet the international world of family offices and private banking, and to speak with it comfortably in English.',
      sections: [
        {
          heading: 'Who members can meet',
          body: ['Through conferences, events and introductions, members have opportunities to connect with professionals in fields such as:'],
          points: ['Family offices', 'Private banking', 'Tax advisory', 'Potential overseas buyers and strategic partners for business succession'],
        },
        {
          heading: 'What is a family office?',
          body: [
            'A family office is a private organisation that looks after the affairs of one or more wealthy families, often including investments, succession and philanthropy. Much of this world works through personal introductions, and across borders its common language is usually English.',
          ],
        },
        {
          heading: 'English for conversations about wealth',
          body: ['Speaking with private bankers or advisers overseas calls for precise, discreet English. Your coaching can focus on the vocabulary and the manner these meetings require.'],
        },
        {
          heading: 'What we do not do',
          body: [
            'NOW GLOBAL provides English coaching, introductions and invitations. We do not manage assets, recommend or sell investments, or give financial, legal or tax advice. Please consult a licensed professional for those decisions.',
          ],
        },
      ],
      faq: [
        { q: 'Does NOW GLOBAL offer wealth management or tax advice?', a: 'No. We do not manage assets or give investment, legal or tax advice. We offer opportunities to meet professionals who work in those fields.' },
        { q: 'Can I attend investment conferences as a member?', a: 'Members receive invitations to leading investment conferences. Conference fees and travel are charged separately.' },
        { q: 'Are introductions guaranteed?', a: 'No. Introductions depend on your goals and on availability, and we do not guarantee business or investment results.' },
      ],
    },
    ja: {
      h1: 'ファミリーオフィス・投資家との国際的な交流',
      intro:
        'ファミリーオフィスやプライベートバンキングといった国際的な世界とつながり、英語で自然に対話したいとお考えの、日本の経営者・投資家の方へ。',
      sections: [
        {
          heading: 'メンバーが出会える専門家',
          body: ['カンファレンス、イベント、ご紹介を通じて、次のような分野のプロフェッショナルとつながる機会があります。'],
          points: ['ファミリーオフィス', 'プライベートバンキング', '税務アドバイザリー', '事業承継に向けた、海外の買い手候補・戦略的パートナー'],
        },
        {
          heading: 'ファミリーオフィスとは',
          body: [
            'ファミリーオフィスとは、富裕層の一族のために、資産運用、承継、慈善活動などを担う専門組織です。個人的な紹介を通じて関係が築かれることが多く、国境を越える場面では、英語が共通語となるのが一般的です。',
          ],
        },
        {
          heading: '資産や事業を語るための英語',
          body: ['海外のプライベートバンカーや専門家との対話には、正確で品位のある英語が求められます。こうした面談に必要な語彙と話し方に重点を置いたコーチングも可能です。'],
        },
        {
          heading: '私たちが行わないこと',
          body: [
            'NOW GLOBALが提供するのは、英語コーチング、ご紹介、イベントへのご招待です。資産運用（ウェルスマネジメント）、投資商品の勧誘・販売、金融・法律・税務に関する助言は行っておりません。これらのご判断については、資格を持つ専門家にご相談ください。',
          ],
        },
      ],
      faq: [
        { q: 'ウェルスマネジメントや国際税務の相談はできますか？', a: 'いいえ。資産運用や、投資・法律・税務に関する助言は行っておりません。これらの分野で活躍する専門家と出会う機会をご提供しています。' },
        { q: '投資カンファレンスに参加できますか？', a: 'メンバーの方を、有力な投資カンファレンスへご招待しています。参加費と渡航費は別途必要です。' },
        { q: '専門家の紹介は保証されますか？', a: 'いいえ。ご紹介は目標や状況により異なり、ビジネス上の結果や投資収益を保証するものではありません。' },
      ],
    },
  },

  '/faq': {
    en: {
      h1: 'Frequently asked questions',
      intro: 'Clear answers about NOW GLOBAL: what it is, who it is for, what it costs and how to join.',
      sections: [],
      faq: [
        { q: 'What is NOW GLOBAL?', a: 'NOW GLOBAL is a membership, by application, that combines one-to-one English coaching with personal mentorship, curated international experiences and global business networking. It is designed for business owners, entrepreneurs, executives and other ambitious professionals.' },
        { q: 'Is NOW GLOBAL an English conversation school?', a: 'No. English coaching is at its centre, but members also receive mentorship, invitations to international events and access to a private community.' },
        { q: 'How much does it cost?', a: 'Membership programmes start from ¥60,000 per month (excl. tax). The initial consultation is ¥10,000. Travel, conference and event fees are separate.' },
        { q: 'How do I join?', a: 'Apply on this website for a private one-hour consultation, held in person in Tokyo. We discuss your background, goals and eligibility, then you choose a 3, 6 or 12-month programme and are matched with a coach.' },
        { q: 'Where do the lessons take place?', a: 'In person or online from anywhere in the world. The initial consultation is held in person in Tokyo.' },
        { q: 'What English level do I need?', a: 'None in particular. Programmes are personalised for all levels, from beginner to fluent.' },
        { q: 'How often are sessions held?', a: 'Once a week, for one hour, arranged around your schedule.' },
        { q: 'Can I get a refund?', a: 'Fees are non-refundable once paid. Please read the Terms of Service before you apply.' },
        { q: 'Do you give investment, legal or tax advice?', a: 'No. We introduce members to professionals and events, but we do not give financial, legal or tax advice.' },
      ],
    },
    ja: {
      h1: 'よくあるご質問',
      intro: 'NOW GLOBALとは何か、どのような方のためのものか、料金、ご入会の方法についてお答えします。',
      sections: [],
      faq: [
        { q: 'NOW GLOBAL（ナウグローバル）とは何ですか？', a: 'マンツーマンの英語コーチングに、パーソナルメンターシップ、厳選された海外体験、グローバルビジネスネットワーキングを組み合わせた、審査制のメンバーシップです。経営者、起業家、役員をはじめ、志の高い方のために設計されています。' },
        { q: 'NOW GLOBALは英会話スクールですか？', a: 'いいえ。英語コーチングを中心としながら、メンターシップ、国際イベントへのご招待、メンバー限定コミュニティもご利用いただけるメンバーシップです。' },
        { q: '料金はいくらですか？', a: 'メンバーシップは月額¥60,000〜（税抜）、初回カウンセリングは¥10,000です。渡航費、カンファレンス・イベント参加費は別途必要です。' },
        { q: '入会するにはどうすればよいですか？', a: '本ウェブサイトから、東京での個別カウンセリング（対面・1時間）にお申し込みください。ご経歴、目標、ご入会の適性をお伺いした後、3ヶ月・6ヶ月・12ヶ月のプログラムをお選びいただき、コーチをご紹介します。' },
        { q: 'レッスンはどこで受けられますか？', a: '対面、または世界中どこからでもオンラインで受講いただけます。初回カウンセリングは東京にて対面で実施しています。' },
        { q: 'どのくらいの英語力が必要ですか？', a: '特に条件はありません。初級から上級まで、あらゆるレベルに合わせたプログラムをご用意しています。' },
        { q: 'セッションの頻度はどのくらいですか？', a: '週に一度、60分です。日程はご予定に合わせて調整します。' },
        { q: '返金はできますか？', a: 'お支払い後の返金はいたしかねます。お申し込みの前に、利用規約をご確認ください。' },
        { q: '投資・法律・税務の助言は受けられますか？', a: 'いいえ。専門家やイベントをご紹介することはありますが、金融・法律・税務に関する助言は行っておりません。' },
      ],
    },
  },
}
