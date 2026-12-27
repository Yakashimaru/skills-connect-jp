import { Helmet } from 'react-helmet-async'
import { Container, PageHero } from '../../components/premium/Sections'
import { EFFECTIVE_DATE, useLegalContent, type LegalDoc } from '../../content/legal'

// Terms, privacy policy and the 特定商取引法 notice share one layout
export default function Legal({ doc }: { doc: 'terms' | 'privacy' | 'notice' }) {
  const { l, lang } = useLegalContent()
  const page = l[doc]

  return (
    <>
      <Helmet>
        <title>{`${page.title} – NOW GLOBAL`}</title>
        <meta name="description" content={page.intro} />
      </Helmet>

      <PageHero title={page.title} body={page.intro} />

      <section className="bg-ivory py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            {'rows' in page ? (
              <dl className="divide-y divide-line border-y border-line">
                {page.rows.map(([label, value]) => (
                  <div key={label} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                    <dt className="text-sm font-semibold text-ink">{label}</dt>
                    <dd className="leading-relaxed text-ink/75">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <Sections doc={page} />
            )}
            <p className="mt-12 text-sm text-muted">
              {l.updated}: {EFFECTIVE_DATE[lang]}
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}

function Sections({ doc }: { doc: LegalDoc }) {
  return (
    <div className="space-y-12">
      {doc.sections.map(s => (
        <section key={s.heading}>
          <h2 className="font-display text-2xl text-ink">{s.heading}</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-ink/75">
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
