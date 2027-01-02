import { Link } from 'react-router-dom'
import { GUIDE_LINKS, GUIDES_BY_PILLAR } from '../../content/guideLinks'
import { useLang, useLocalePath } from '../../lib/locale'
import { usePremiumContent } from '../../content/premium'
import { BreakableTitle, ClosingCTA, Container, PageHero } from '../../components/premium/Sections'
import { Seo } from '../../components/premium/Seo'

export default function Services() {
  const c = usePremiumContent()
  const lang = useLang()
  const to = useLocalePath()

  return (
    <>
      <Seo path="/services" />

      <PageHero
        eyebrow={c.pillarsIntro.eyebrow}
        title={c.pillarsIntro.title}
        image="lounge.jpg"
      />

      <section className="bg-paper">
        {c.pillars.map((p, i) => (
          <div key={p.number} className={i % 2 ? 'bg-ivory' : 'bg-paper'}>
            <Container className="grid gap-10 py-24 md:grid-cols-[10rem_1fr_1fr] md:gap-16">
              <p className="font-display text-7xl leading-none text-gold">{p.number}</p>
              <div>
                <h2 className="font-display text-4xl leading-tight text-ink md:text-5xl"><BreakableTitle text={p.title} /></h2>
                <p className="mt-6 text-lg leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {GUIDE_LINKS.filter(g => GUIDES_BY_PILLAR[p.number]?.includes(g.path)).map(g => (
                    <li key={g.path}>
                      <Link to={to(g.path)} className="text-maroon underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
                        {g[lang]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="space-y-4 border-t border-line pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                {p.points.map(pt => (
                  <li key={pt} className="flex gap-3 text-ink/85">
                    <span className="mt-[0.7rem] h-px w-5 shrink-0 bg-gold" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        ))}
      </section>

      <ClosingCTA />
    </>
  )
}
