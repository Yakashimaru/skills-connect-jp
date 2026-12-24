import { Helmet } from 'react-helmet-async'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePremiumContent } from '../../content/premium'
import { fetchSiteProfiles, type SiteProfile } from '../../lib/premium'
import { ClosingCTA, Container, PageHero } from '../../components/premium/Sections'

export default function About() {
  const c = usePremiumContent()
  const a = c.about
  const { i18n } = useTranslation()
  const ja = (i18n.resolvedLanguage ?? 'en').startsWith('ja')

  // Profiles come from Supabase so names and photos stay out of the repo.
  // undefined = loading, [] = none published (or Supabase unavailable).
  const [profiles, setProfiles] = useState<SiteProfile[] | undefined>()
  useEffect(() => {
    fetchSiteProfiles().then(setProfiles, () => setProfiles([]))
  }, [])

  return (
    <>
      <Helmet>
        <title>{`${a.title} – Kaiyui`}</title>
        <meta name="description" content={a.body} />
      </Helmet>

      <PageHero title={a.heroTitle} body={a.body} />

      <section className="bg-ivory py-28">
        <Container>
          {profiles === undefined ? (
            <div className="h-96" />
          ) : profiles.length === 0 ? (
            <Profile eyebrow={a.founderEyebrow} name={a.placeholderName} title={a.defaultTitle} note={a.comingSoon} />
          ) : (
            <div className="space-y-24">
              {profiles.map(p => (
                <Profile
                  key={p.id}
                  eyebrow={a.founderEyebrow}
                  name={ja ? p.name_ja : p.name_en}
                  title={(ja ? p.title_ja : p.title_en) || a.defaultTitle}
                  bio={ja ? p.bio_ja : p.bio_en}
                  photo={p.photo_url}
                />
              ))}
            </div>
          )}
        </Container>
      </section>

      <ClosingCTA />
    </>
  )
}

function Profile({
  eyebrow,
  name,
  title,
  bio,
  photo,
  note,
}: {
  eyebrow: string
  name: string
  title: string
  bio?: string
  photo?: string | null
  note?: string
}) {
  return (
    <article className="grid items-start gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
      {photo ? (
        <img src={photo} alt={name} className="aspect-[4/5] w-full object-cover" />
      ) : (
        <div
          className="flex aspect-[4/5] w-full items-center justify-center"
          style={{ background: 'linear-gradient(to bottom, #2A1418, #17090D)' }}
        >
          <span className="font-display text-7xl text-gold/40">K</span>
        </div>
      )}
      <div className="md:pt-6">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">{name}</h2>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.15em] text-maroon">{title}</p>
        <div className="my-8 h-px w-16 bg-gold" />
        {bio && (
          <div className="space-y-5 leading-relaxed text-ink/80">
            {bio.split(/\n\s*\n/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}
        {note && <p className="text-sm italic text-muted">{note}</p>}
      </div>
    </article>
  )
}
