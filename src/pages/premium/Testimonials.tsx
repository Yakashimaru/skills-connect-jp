import { Helmet } from 'react-helmet-async'
import { usePremiumContent } from '../../content/premium'
import { ClosingCTA, Container, PageHero } from '../../components/premium/Sections'

export default function Testimonials() {
  const c = usePremiumContent()
  const t = c.testimonials

  return (
    <>
      <Helmet>
        <title>{`${t.title} – Kaiyui`}</title>
        <meta name="description" content={t.body} />
      </Helmet>

      <PageHero title={t.title} body={t.body} />

      {/* Placeholder cards until real testimonials are provided */}
      <section className="bg-ivory py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            {[1, 2, 3].map(n => (
              <figure key={n} className="flex flex-col border border-line bg-paper p-10">
                <span aria-hidden="true" className="font-display text-7xl leading-none text-gold/40">“</span>
                <p className="eyebrow mt-2">{t.placeholder}</p>
                <blockquote className="mt-4 font-display text-2xl leading-snug text-ink/50 italic">
                  {t.quote}
                </blockquote>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-center text-sm italic text-muted">{t.comingSoon}</p>
        </Container>
      </section>

      <ClosingCTA />
    </>
  )
}
