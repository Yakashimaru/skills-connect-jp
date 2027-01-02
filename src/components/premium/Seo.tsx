import { usePremiumContent } from '../../content/premium'
import { useLegalContent } from '../../content/legal'
import { GUIDE_LINKS, type GuidePath } from '../../content/guideLinks'
import type { Faq } from '../../content/guides'
import { SEO_PAGES, SITE_NAME, SITE_NAME_ALIASES, SITE_NAME_BY_LANG, SITE_URL, type SeoPath } from '../../content/seo'
import { localePath, useLang, type Lang } from '../../lib/locale'

const abs = (path: string, lang: Lang) => SITE_URL + localePath(path, lang)
const ORG_ID = `${SITE_URL}/#organization`

/** Search and link-preview tags for a public page. React moves the title,
 *  meta and link tags into <head>. */
export function Seo({ path, faq }: { path: SeoPath; faq?: Faq[] }) {
  const lang = useLang()
  const { title, description } = SEO_PAGES[path][lang]
  const url = abs(path, lang)

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={abs(path, 'en')} />
      <link rel="alternate" hrefLang="ja" href={abs(path, 'ja')} />
      <link rel="alternate" hrefLang="x-default" href={abs(path, 'en')} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={lang === 'ja' ? 'ja_JP' : 'en_US'} />
      <meta property="og:locale:alternate" content={lang === 'ja' ? 'en_US' : 'ja_JP'} />
      <meta property="og:image" content={`${SITE_URL}/og-${lang}.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={SITE_NAME_BY_LANG[lang]} />
      <meta name="twitter:card" content="summary_large_image" />

      <JsonLd path={path} faq={faq} />
    </>
  )
}

/** For pages that must stay out of search results */
export function NoIndex({ title }: { title: string }) {
  return (
    <>
      <title>{title}</title>
      <meta name="robots" content="noindex, nofollow" />
    </>
  )
}

// Structured data. It only states facts that are visible on the page.
function JsonLd({ path, faq }: { path: SeoPath; faq?: Faq[] }) {
  const lang = useLang()
  const c = usePremiumContent()
  const { l } = useLegalContent()
  const graph: object[] = []

  if (path === '/') {
    graph.push(
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE_NAME,
        alternateName: SITE_NAME_ALIASES,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        description: SEO_PAGES['/'][lang].description,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: SITE_NAME_ALIASES,
        url: `${SITE_URL}/`,
        inLanguage: ['en', 'ja'],
        publisher: { '@id': ORG_ID },
      },
    )
  } else {
    const label = GUIDE_LINKS.find(g => g.path === path)?.[lang] ?? {
      '/services': c.nav.services,
      '/philosophy': c.nav.philosophy,
      '/testimonials': c.nav.testimonials,
      '/apply': c.nav.apply,
      '/terms': l.footer.terms,
      '/privacy': l.footer.privacy,
      '/legal': l.footer.notice,
    }[path as Exclude<SeoPath, '/' | GuidePath>]
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: abs('/', lang) },
        { '@type': 'ListItem', position: 2, name: label, item: abs(path, lang) },
      ],
    })
  }

  const provider = { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: `${SITE_URL}/` }
  if (path === '/services') {
    graph.push(
      ...c.pillars.map(p => ({
        '@type': 'Service',
        name: p.title.replaceAll('\u200B', ''),
        description: p.summary,
        provider,
      })),
    )
  }
  if (path === '/apply') {
    graph.push({
      '@type': 'Service',
      name: c.apply.payment.item,
      description: c.journey[0].body,
      provider,
      areaServed: { '@type': 'City', name: lang === 'ja' ? '東京' : 'Tokyo' },
      offers: { '@type': 'Offer', price: 10000, priceCurrency: 'JPY', url: abs('/apply', lang) },
    })
  }

  if (faq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }

  // Escape "<" so the text can never close the script tag
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
