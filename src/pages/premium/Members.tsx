import { Helmet } from 'react-helmet-async'
import { useEffect, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { usePremiumContent } from '../../content/premium'
import { fetchMemberOffer, type MemberOfferRow } from '../../lib/premium'
import { Container, PageHero, ProgrammeCard, SectionHeading } from '../../components/premium/Sections'

// Private page shown in person during a consultation, unlocked with a
// single shared code. Not linked from the site. The code is checked by Supabase (get_member_offer), which only then
// returns prices and payment links, so neither is in the public bundle.

const STORAGE_KEY = 'kaiyui-member-code'
const field =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-0'

export default function Members() {
  const c = usePremiumContent()
  const m = c.members
  const { i18n } = useTranslation()
  const ja = (i18n.resolvedLanguage ?? 'en').startsWith('ja')

  const [code, setCode] = useState('')
  const [offer, setOffer] = useState<MemberOfferRow[] | null>(null)
  const [status, setStatus] = useState<'idle' | 'checking' | 'invalid' | 'error'>('idle')

  async function unlock(value: string, remember: boolean) {
    setStatus('checking')
    try {
      const rows = await fetchMemberOffer(value)
      if (rows.length === 0) {
        sessionStorage.removeItem(STORAGE_KEY)
        setStatus(remember ? 'invalid' : 'idle')
        return
      }
      sessionStorage.setItem(STORAGE_KEY, value)
      setCode(value)
      setOffer(rows)
      setStatus('idle')
    } catch {
      setStatus('error')
    }
  }

  // Keep the page open on refresh within the same browser tab
  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (saved) unlock(saved, false)
  }, [])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (code.trim()) unlock(code.trim(), true)
  }

  function lock() {
    sessionStorage.removeItem(STORAGE_KEY)
    setOffer(null)
    setCode('')
  }

  function payUrl(link: string) {
    const url = new URL(link)
    url.searchParams.set('locale', ja ? 'ja' : 'en')
    return url.toString()
  }

  return (
    <>
      <Helmet>
        <title>{offer ? `${m.title} – NOW GLOBAL` : 'NOW GLOBAL'}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {!offer ? (
        // Locked: a bare code box with no heading or description, so a
        // visitor who finds the URL learns nothing about what is behind it
        <section className="flex min-h-[70vh] items-center bg-ivory pb-20 pt-40">
          <Container>
            <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-8 text-center">
              <div>
                <label htmlFor="code" className="block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">
                  {m.codeLabel}
                </label>
                <input
                  id="code"
                  className={`${field} text-center tracking-[0.2em]`}
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
              </div>
              {status === 'invalid' && <p className="text-sm text-maroon">{m.invalid}</p>}
              {status === 'error' && <p className="text-sm text-maroon">{m.error}</p>}
              <button type="submit" className="btn-gold w-full disabled:opacity-60 sm:w-auto" disabled={status === 'checking'}>
                {status === 'checking' ? m.checking : m.submit}
              </button>
            </form>
          </Container>
        </section>
      ) : (
        <>
          <PageHero eyebrow={m.eyebrow} title={m.title} body={c.membershipIntro.heroBody} />

          <section className="bg-ivory py-28">
            <Container>
              <div className="grid items-stretch gap-8 lg:grid-cols-3 lg:gap-0">
                {c.programmes.map(p => {
                  const row = offer.find(o => o.programme_id === p.id)
                  const featured = !!p.recommended
                  return (
                    <ProgrammeCard
                      key={p.id}
                      programme={p}
                      price={row ? <Price row={row} ja={ja} dark={featured} /> : undefined}
                      action={
                        row?.payment_link ? (
                          <a href={payUrl(row.payment_link)} className={`mt-10 ${featured ? 'btn-gold' : 'btn-outline text-ink'}`}>
                            {m.pay}
                          </a>
                        ) : (
                          <p className={`mt-10 text-sm italic ${featured ? 'text-ivory/60' : 'text-muted'}`}>{m.payLater}</p>
                        )
                      }
                    />
                  )
                })}
              </div>
              {offer
                .filter(o => o.programme_id === 'private')
                .map(o => (
                  <PrivateTier key={o.programme_id} row={o} ja={ja} payHref={o.payment_link ? payUrl(o.payment_link) : null} payLabel={m.pay} payLater={m.payLater} />
                ))}
              <p className="mt-12 text-center text-xs uppercase tracking-[0.2em] text-muted">{m.secure}</p>
            </Container>
          </section>

          <section className="bg-ink py-28 text-ivory">
            <Container className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
              <SectionHeading dark eyebrow={c.addOns.eyebrow} title={c.addOns.title} body={c.addOns.note} />
              <dl className="border-t border-white/15">
                {c.addOns.rows.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-6">
                    <dt className="text-ivory/80">{label}</dt>
                    <dd className="font-display text-2xl text-gold-light">{value}</dd>
                  </div>
                ))}
              </dl>
            </Container>
          </section>

          <div className="bg-ink pb-16 text-center">
            <button onClick={lock} className="text-xs uppercase tracking-[0.2em] text-ivory/50 hover:text-ivory">
              {m.exit}
            </button>
          </div>
        </>
      )}
    </>
  )
}

// Crossed-out original price, the discounted price, then a small note
function Price({ row, ja, dark }: { row: MemberOfferRow; ja: boolean; dark?: boolean }) {
  const note = ja ? row.note_ja : row.note_en
  return (
    <>
      {row.original_price && (
        <p className={`text-sm line-through ${dark ? 'text-ivory/45' : 'text-muted'}`}>{row.original_price}</p>
      )}
      <p className="font-display text-3xl">{ja ? row.price_ja : row.price_en}</p>
      {note && <p className={`mt-2 text-sm ${dark ? 'text-ivory/60' : 'text-muted'}`}>{note}</p>}
    </>
  )
}

// Invitation-only tier: all of its copy comes from the database row
function PrivateTier({
  row,
  ja,
  payHref,
  payLabel,
  payLater,
}: {
  row: MemberOfferRow
  ja: boolean
  payHref: string | null
  payLabel: string
  payLater: string
}) {
  const features = ja ? row.features_ja : row.features_en
  return (
    <article className="relative mt-16 bg-maroon-deep p-10 text-ivory md:p-14">
      <div className="pointer-events-none absolute inset-2 border border-gold/30 md:inset-3" />
      <div className="relative grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow text-gold-light">{ja ? row.label_ja : row.label_en}</p>
          <h3 className="mt-4 font-display text-3xl md:text-4xl">{ja ? row.name_ja : row.name_en}</h3>
          <div className="mt-6 text-gold-light">
            <Price row={row} ja={ja} dark />
          </div>
        </div>
        <div className="flex flex-col">
          <ul className="flex-1 space-y-4 text-sm">
            {features.map(f => (
              <li key={f} className="flex gap-3">
                <span className="mt-[0.55rem] h-px w-4 shrink-0 bg-gold" />
                <span className="text-ivory/85">{f}</span>
              </li>
            ))}
          </ul>
          {payHref ? (
            <a href={payHref} className="btn-gold mt-10 self-start">{payLabel}</a>
          ) : (
            <p className="mt-10 text-sm italic text-ivory/60">{payLater}</p>
          )}
        </div>
      </div>
    </article>
  )
}
