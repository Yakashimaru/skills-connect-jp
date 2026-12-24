import { Helmet } from 'react-helmet-async'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePremiumContent } from '../../content/premium'
import { fetchTestimonials, type Testimonial } from '../../lib/premium'
import { ClosingCTA, Container, PageHero } from '../../components/premium/Sections'

export default function Testimonials() {
  const c = usePremiumContent()
  const t = c.testimonials
  const { i18n } = useTranslation()
  const ja = (i18n.resolvedLanguage ?? 'en').startsWith('ja')

  // Testimonials come from Supabase so names stay out of the repo.
  // undefined = loading, [] = none published (or Supabase unavailable).
  const [items, setItems] = useState<Testimonial[] | undefined>()
  useEffect(() => {
    fetchTestimonials().then(setItems, () => setItems([]))
  }, [])

  return (
    <>
      <Helmet>
        <title>{`${t.title} – NOW GLOBAL`}</title>
        <meta name="description" content={t.body} />
      </Helmet>

      <PageHero title={t.title} body={t.body} />

      <section className="bg-ivory py-28">
        <Container>
          {items === undefined ? (
            <div className="h-96" />
          ) : items.length === 0 ? (
            <>
              {/* Placeholder cards until testimonials are published */}
              <div className="grid gap-10 md:grid-cols-3">
                {[1, 2, 3].map(n => (
                  <figure key={n} className="flex flex-col border border-line bg-paper p-10">
                    <span aria-hidden="true" className="font-display text-7xl leading-none text-gold/40">“</span>
                    <p className="eyebrow mt-2">{t.placeholder}</p>
                    <blockquote className="mt-4 font-display text-2xl leading-snug text-ink/50 italic">{t.quote}</blockquote>
                  </figure>
                ))}
              </div>
              <p className="mt-10 text-center text-sm italic text-muted">{t.comingSoon}</p>
            </>
          ) : (
            // One centred column: each testimonial reads as a pull-quote, so
            // texts of different lengths never leave gaps
            <div className="mx-auto max-w-3xl divide-y divide-gold/30">
              {items.map(item => {
                const role = ja ? item.role_ja : item.role_en
                return (
                  <figure key={item.id} className="py-16 first:pt-0 last:pb-0 md:text-center">
                    <span aria-hidden="true" className="block font-display text-6xl leading-[0.6] text-gold">“</span>
                    <blockquote className="mt-6 space-y-5 font-display text-lg leading-relaxed text-ink/90 md:text-2xl">
                      {(ja ? item.quote_ja : item.quote_en).split(/\n\s*\n/).map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </blockquote>
                    <figcaption className="mt-8">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">{ja ? item.name_ja : item.name_en}</p>
                      {role && <p className="mt-1 text-xs uppercase tracking-[0.15em] text-maroon">{role}</p>}
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          )}
        </Container>
      </section>

      <ClosingCTA />
    </>
  )
}
