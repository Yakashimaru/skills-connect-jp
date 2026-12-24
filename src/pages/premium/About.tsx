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
        <title>{`${a.title} – NOW GLOBAL`}</title>
        <meta name="description" content={a.body} />
      </Helmet>

      <PageHero title={a.heroTitle} body={a.body} />

      <section className="bg-ivory py-28">
        <Container>
          <div className="mx-auto max-w-4xl">
            {profiles === undefined ? (
              <div className="h-72" />
            ) : (
              <div className="divide-y divide-line border border-line bg-paper px-8 md:px-12">
                {profiles.length === 0 ? (
                  <Profile name={a.placeholderName} title={a.defaultTitle} bio={a.comingSoon} muted />
                ) : (
                  profiles.map(p => (
                    <Profile
                      key={p.id}
                      name={ja ? p.name_ja : p.name_en}
                      title={ja ? p.title_ja : p.title_en}
                      summary={ja ? p.summary_ja : p.summary_en}
                      bio={ja ? p.bio_ja : p.bio_en}
                      photo={p.photo_url}
                    />
                  ))
                )}
              </div>
            )}
          </div>
        </Container>
      </section>

      <ClosingCTA />
    </>
  )
}

// One row: round photo on the left, name / role / summary / bio on the right
function Profile({
  name,
  title,
  summary,
  bio,
  photo,
  muted,
}: {
  name: string
  title: string
  summary?: string
  bio?: string
  photo?: string | null
  muted?: boolean
}) {
  // Fall back to the monogram if the photo is missing or fails to load
  const [broken, setBroken] = useState(false)
  return (
    <article className="grid gap-8 py-12 sm:grid-cols-[9rem_1fr] sm:gap-10 md:py-14">
      {photo && !broken ? (
        <img
          src={photo}
          alt={name}
          onError={() => setBroken(true)}
          className="h-36 w-36 rounded-full border border-gold/40 object-cover object-[center_30%]"
        />
      ) : (
        <div
          className="flex h-36 w-36 items-center justify-center rounded-full"
          style={{ background: 'linear-gradient(to bottom, #2A1418, #17090D)' }}
        >
          <span className="font-display text-5xl text-gold/40">N</span>
        </div>
      )}
      <div>
        <h2 className="font-display text-4xl text-ink">{name}</h2>
        {title && <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-maroon">{title}</p>}
        {summary && <p className="mt-5 font-display text-2xl leading-snug text-ink/90">{summary}</p>}
        {bio && (
          <div className={`mt-5 space-y-4 leading-relaxed ${muted ? 'text-sm italic text-muted' : 'text-ink/75'}`}>
            {bio.split(/\n\s*\n/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
