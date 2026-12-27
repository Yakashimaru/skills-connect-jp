import { Helmet } from 'react-helmet-async'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePremiumContent, type PremiumContent } from '../../content/premium'
import { fetchSiteProfiles, fetchTestimonials, type SiteProfile, type Testimonial } from '../../lib/premium'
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

  // Founder card under the quotes, also from Supabase (first profile)
  const [founder, setFounder] = useState<SiteProfile | null>(null)
  useEffect(() => {
    fetchSiteProfiles().then(p => setFounder(p[0] ?? null), () => {})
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
            <Carousel items={items} ja={ja} labels={t} />
          )}
          {founder && <FounderCard profile={founder} ja={ja} labels={t} />}
        </Container>
      </section>

      <ClosingCTA />
    </>
  )
}

// Short intro to the founder: photo, name and the first bio paragraph
function FounderCard({
  profile,
  ja,
  labels,
}: {
  profile: SiteProfile
  ja: boolean
  labels: PremiumContent['testimonials']
}) {
  const [broken, setBroken] = useState(false)
  const name = ja ? profile.name_ja : profile.name_en
  const intro = ((ja ? profile.summary_ja : profile.summary_en) || (ja ? profile.bio_ja : profile.bio_en))
    .split(/\n\s*\n/)[0]
  return (
    <aside className="mx-auto mt-24 grid max-w-4xl items-center gap-8 border-t border-line pt-16 sm:grid-cols-[8rem_1fr] sm:gap-10">
      {profile.photo_url && !broken ? (
        <img
          src={profile.photo_url}
          alt={name}
          loading="lazy"
          onError={() => setBroken(true)}
          className="h-32 w-32 rounded-full border border-gold/40 object-cover object-[center_30%]"
        />
      ) : (
        <div className="h-32 w-32 rounded-full" style={{ background: 'linear-gradient(to bottom, #2A1418, #17090D)' }} />
      )}
      <div>
        <p className="eyebrow">{labels.founderEyebrow}</p>
        <h2 className="mt-3 font-display text-3xl text-ink">{name}</h2>
        <p className="mt-4 leading-relaxed text-ink/75">{intro}</p>
        <Link to="/about" className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-maroon hover:text-gold">
          {labels.founderLink} →
        </Link>
      </div>
    </aside>
  )
}

const AUTO_ADVANCE_MS = 9000

// One testimonial at a time, fading to the next every few seconds. All
// slides share one grid cell, so the box is as tall as the longest quote
// and the page never jumps. Pauses on hover/focus and for reduced motion.
function Carousel({
  items,
  ja,
  labels,
}: {
  items: Testimonial[]
  ja: boolean
  labels: PremiumContent['testimonials']
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = items.length
  const go = useCallback((step: number) => setIndex(i => (i + step + count) % count), [count])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduced || count < 2) return
    const id = window.setTimeout(() => go(1), AUTO_ADVANCE_MS)
    return () => window.clearTimeout(id)
  }, [index, paused, count, go])

  const arrow = 'hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-ink md:flex'

  return (
    <div
      className="mx-auto max-w-7xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="flex items-center gap-6 lg:gap-12">
        {count > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className={arrow}>
            <span aria-hidden="true">←</span>
          </button>
        )}

        {/* Framed card: thin gold border with a fainter inner frame */}
        <div className="relative flex-1 border border-gold/50 bg-paper px-8 py-16 sm:px-14 md:px-24 md:py-16 lg:px-32">
          <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-gold/20 md:inset-3" />
          <div className="relative grid">
          {items.map((item, i) => {
            const role = ja ? item.role_ja : item.role_en
            const active = i === index
            return (
              <figure
                key={item.id}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 flex h-full flex-col items-center justify-center text-center transition-opacity duration-700 ${
                  active ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                {/* Opening and closing marks mirror each other around the
                    text: beside the first and last lines on wider screens,
                    just above and below it on phones */}
                <div className="relative w-full max-w-4xl">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 left-0 select-none font-display text-[6rem] leading-none text-gold/20 md:-left-16 md:-top-11 md:text-[8rem]"
                >
                  “
                </span>
                <blockquote className="space-y-5 font-display text-lg leading-relaxed text-ink/85 md:text-[1.4rem]">
                  {(ja ? item.quote_ja : item.quote_en).split(/\n\s*\n/).map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                </blockquote>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 right-0 select-none font-display text-[6rem] leading-none text-gold/20 md:-right-16 md:-bottom-[5.25rem] md:text-[8rem]"
                >
                  ”
                </span>
                </div>
                <figcaption className="mt-8 flex flex-col items-center">
                  <span aria-hidden="true" className="mb-5 h-px w-12 bg-gold" />
                  <p className="font-display text-4xl italic text-ink">{ja ? item.name_ja : item.name_en}</p>
                  {role && <p className="mt-2 text-xs uppercase tracking-[0.2em] text-maroon">{role}</p>}
                </figcaption>
              </figure>
            )
          })}
          </div>
        </div>

        {count > 1 && (
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className={arrow}>
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

      {count > 1 && (
        <div className="mt-12 flex items-center justify-center gap-3">
          {/* Arrows are hidden on phones; dots work everywhere */}
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${labels.goTo} ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-gold' : 'w-2 bg-gold/30 hover:bg-gold/60'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
