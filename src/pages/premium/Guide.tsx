import { Link } from 'react-router-dom'
import { GUIDE_LINKS, type GuidePath } from '../../content/guideLinks'
import { GUIDES } from '../../content/guides'
import { usePremiumContent } from '../../content/premium'
import { useLang, useLocalePath } from '../../lib/locale'
import { ClosingCTA, Container, PageHero } from '../../components/premium/Sections'
import { Seo } from '../../components/premium/Seo'

// One topic page: what it is, details, questions, links to the other topics
export default function Guide({ path }: { path: GuidePath }) {
  const lang = useLang()
  const to = useLocalePath()
  const c = usePremiumContent()
  const g = GUIDES[path][lang]

  return (
    <>
      <Seo path={path} faq={g.faq} />

      <PageHero title={g.h1} body={g.intro} />

      {g.sections.length > 0 && (
        <section className="bg-paper py-24">
          <Container>
            <div className="mx-auto max-w-3xl space-y-16">
              {g.sections.map(s => (
                <article key={s.heading} className="border-t border-gold/60 pt-8">
                  <h2 className="font-display text-3xl leading-tight text-ink md:text-4xl">{s.heading}</h2>
                  {s.body.map(p => (
                    <p key={p} className="mt-5 text-lg leading-relaxed text-muted">{p}</p>
                  ))}
                  {s.points && (
                    <ul className="mt-6 space-y-3 text-ink/85">
                      {s.points.map(pt => (
                        <li key={pt} className="flex gap-3">
                          <span className="mt-[0.7rem] h-px w-5 shrink-0 bg-gold" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-ivory py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            {/* On the FAQ page the heading would only repeat the title */}
            {path !== '/faq' && <h2 className="font-display text-3xl text-gold md:text-4xl">{c.guides.faq}</h2>}
            <div className={`divide-y divide-line border-y border-line ${path === '/faq' ? '' : 'mt-10'}`}>
              {g.faq.map(f => (
                <div key={f.q} className="py-8">
                  <h3 className="font-display text-2xl leading-snug text-ink">{f.q}</h3>
                  <p className="mt-3 leading-relaxed text-ink/75">{f.a}</p>
                </div>
              ))}
            </div>

            <nav aria-label={c.guides.more} className="mt-16">
              <p className="eyebrow">{c.guides.more}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {GUIDE_LINKS.filter(l => l.path !== path).map(l => (
                  <li key={l.path}>
                    <Link to={to(l.path)} className="text-maroon underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
                      {l[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </section>

      <ClosingCTA />
    </>
  )
}
