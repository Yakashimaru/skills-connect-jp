import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import { usePremiumContent } from '../../content/premium'
import { Container } from '../../components/premium/Sections'
import { submitContact } from '../../lib/contact'

const field =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-0'
const label = 'block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted'

// Stripe Payment Link for the consultation fee. When unset, the pay
// button is shown disabled as "coming soon".
const paymentLink = import.meta.env.VITE_STRIPE_PAYMENT_LINK as string | undefined

// Earliest bookable date: tomorrow, as YYYY-MM-DD in local time
function tomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function Apply() {
  const c = usePremiumContent()
  const { i18n } = useTranslation()
  const f = c.apply.form
  const sch = c.apply.schedule
  const pay = c.apply.payment
  const minDate = tomorrow()
  const [params] = useSearchParams()
  const paid = params.get('paid') === '1'
  const initialProgramme = c.programmes.some(p => p.id === params.get('programme')) ? params.get('programme')! : ''

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    profile: '0',
    programme: initialProgramme,
    level: '1',
    goals: '',
    date1: '',
    time1: '',
    date2: '',
    time2: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'redirecting' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  // Per-field messages for the required fields (name, email, 1st choice)
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof typeof form, string>>>({})

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [k]: e.target.value }))
    setFieldErrors(prev => (prev[k] ? { ...prev, [k]: undefined } : prev))
  }

  const fieldError = (k: keyof typeof form) =>
    fieldErrors[k] ? <p className="mt-2 text-sm text-maroon" role="alert">{fieldErrors[k]}</p> : null

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Checked in page order so the first problem is the one we scroll to
    const errs: Partial<Record<keyof typeof form, string>> = {}
    if (!form.name.trim()) errs.name = f.required
    if (!form.email.trim()) errs.email = f.required
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = f.invalidEmail
    if (!form.date1) errs.date1 = f.required
    if (!form.time1) errs.time1 = f.required
    setFieldErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      const el = document.getElementById(first)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el?.focus({ preventScroll: true })
      return
    }
    setError('')
    setStatus('sending')

    const programme = c.programmes.find(p => p.id === form.programme)
    const slot = (date: string, time: string) => (date ? `${date} ${time ? sch.timeOptions[+time] : ''}`.trim() : '-')
    const message = [
      `Phone: ${form.phone || '-'}`,
      `Title & organisation: ${form.role || '-'}`,
      `Profile: ${f.profileOptions[+form.profile]}`,
      `Programme of interest: ${programme ? programme.duration : f.undecided}`,
      `English level: ${f.levelOptions[+form.level]}`,
      `Preferred date (1st): ${slot(form.date1, form.time1)}`,
      `Preferred date (2nd): ${slot(form.date2, form.time2)}`,
      `Consultation fee: ${paymentLink ? 'sent to Stripe checkout' : 'unpaid (send payment link)'}`,
      '',
      'Goals:',
      form.goals,
    ].join('\n')

    const { error: err } = await submitContact({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: `Membership application – ${programme?.name ?? f.undecided}`,
      message,
    })

    if (err) {
      setStatus('error')
      setError(f.error)
    } else if (paymentLink) {
      setStatus('redirecting')
      const url = new URL(paymentLink)
      url.searchParams.set('prefilled_email', form.email.trim())
      url.searchParams.set('locale', (i18n.resolvedLanguage ?? 'en').startsWith('ja') ? 'ja' : 'en')
      window.location.href = url.toString()
    } else {
      setStatus('sent')
    }
  }

  return (
    <>
      <Helmet>
        <title>{`${c.cta.button} – NOW GLOBAL`}</title>
        <meta name="description" content={c.apply.metaDescription} />
      </Helmet>

      <section className="bg-ink pb-16 pt-44 text-ivory">
        <Container>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">{c.apply.title}</h1>
        </Container>
      </section>

      <section className="bg-paper py-24">
        <Container>
          <div className="mx-auto max-w-5xl">
          {paid || status === 'sent' ? (
            <div className="flex flex-col justify-center border border-line bg-ivory p-12">
              <h2 className="font-display text-5xl text-ink">{paid ? pay.paidTitle : f.successTitle}</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{paid ? pay.paidBody : f.successBody}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-8 border border-line bg-ivory p-8 md:grid-cols-2 md:p-12">
              <div>
                <label className={label} htmlFor="name">{f.name} *</label>
                <input id="name" className={field} value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!fieldErrors.name} />
                {fieldError('name')}
              </div>
              <div>
                <label className={label} htmlFor="email">{f.email} *</label>
                <input id="email" type="email" className={field} value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!fieldErrors.email} />
                {fieldError('email')}
              </div>
              <div>
                <label className={label} htmlFor="phone">{f.phone}</label>
                <input id="phone" type="tel" className={field} value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </div>
              <div>
                <label className={label} htmlFor="role">{f.role}</label>
                <input id="role" className={field} value={form.role} onChange={set('role')} autoComplete="organization-title" />
              </div>
              <div>
                <label className={label} htmlFor="profile">{f.profile}</label>
                <select id="profile" className={field} value={form.profile} onChange={set('profile')}>
                  {f.profileOptions.map((o, i) => <option key={o} value={i}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className={label} htmlFor="level">{f.level}</label>
                <select id="level" className={field} value={form.level} onChange={set('level')}>
                  {f.levelOptions.map((o, i) => <option key={o} value={i}>{o}</option>)}
                </select>
              </div>

              <fieldset className="md:col-span-2">
                <legend className={label}>{f.programme}</legend>
                <p className="mt-2 text-sm text-muted">{f.programmeNote}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[...c.programmes.map(p => ({ id: p.id, title: p.duration, sub: p.sessions })), { id: '', title: f.undecided, sub: '' }].map(opt => (
                    <label
                      key={opt.id || 'undecided'}
                      className={`cursor-pointer border p-4 text-sm transition-colors ${
                        form.programme === opt.id ? 'border-gold bg-paper' : 'border-line hover:border-gold/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="programme"
                        value={opt.id}
                        checked={form.programme === opt.id}
                        onChange={set('programme')}
                        className="sr-only"
                      />
                      <span className="block font-medium text-ink">{opt.title}</span>
                      {opt.sub && <span className="mt-1 block text-xs text-muted">{opt.sub}</span>}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="md:col-span-2">
                <label className={label} htmlFor="goals">{f.goals}</label>
                <textarea id="goals" rows={4} className={`${field} resize-none`} value={form.goals} onChange={set('goals')} />
              </div>

              <fieldset className="md:col-span-2">
                <legend className={label}>{sch.legend}</legend>
                <p className="mt-2 text-sm text-muted">{sch.hint}</p>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {([['date1', 'time1', sch.first], ['date2', 'time2', sch.second]] as const).map(([d, t, title]) => (
                    <div key={d} className="border border-line p-5">
                      <p className="text-sm font-medium text-ink">{title}{d === 'date1' && ' *'}</p>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={label} htmlFor={d}>{sch.date}</label>
                          <input id={d} type="date" min={minDate} className={field} value={form[d]} onChange={set(d)} aria-invalid={!!fieldErrors[d]} />
                          {fieldError(d)}
                        </div>
                        <div>
                          <label className={label} htmlFor={t}>{sch.time}</label>
                          <select id={t} className={field} value={form[t]} onChange={set(t)} aria-invalid={!!fieldErrors[t]}>
                            <option value="">–</option>
                            {sch.timeOptions.map((o, i) => <option key={o} value={i}>{o}</option>)}
                          </select>
                          {fieldError(t)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </fieldset>

              <div className="md:col-span-2">
                <p className={label}>{pay.legend}</p>
                <div className="mt-4 border border-line bg-paper p-6 md:p-8">
                  <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <div>
                      <p className="font-medium text-ink">{pay.item}</p>
                      <p className="mt-1 text-sm text-muted">{pay.note}</p>
                    </div>
                    <p className="font-display text-3xl text-ink">{pay.amount}</p>
                  </div>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    {paymentLink ? (
                      <p className="text-sm text-ink">{pay.redirect}</p>
                    ) : (
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          disabled
                          aria-describedby="pay-soon"
                          className="cursor-not-allowed whitespace-nowrap border border-line bg-line/40 px-6 py-3 text-sm font-semibold tracking-wide text-muted"
                        >
                          {pay.button}
                        </button>
                        <span id="pay-soon" className="whitespace-nowrap border border-gold/50 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-gold">
                          {pay.soon}
                        </span>
                      </div>
                    )}
                    <p className="flex items-center gap-2 text-xs text-muted">
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="5" y="11" width="14" height="9" rx="1" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                      </svg>
                      {pay.secure}
                    </p>
                  </div>
                  {!paymentLink && <p className="mt-4 text-sm text-muted">{pay.interim}</p>}
                </div>
              </div>

              <div className="md:col-span-2">
                {error && <p className="mb-4 text-sm text-maroon">{error}</p>}
                <button
                  type="submit"
                  className="btn-gold w-full disabled:opacity-60 sm:w-auto"
                  disabled={status === 'sending' || status === 'redirecting'}
                >
                  {status === 'sending'
                    ? f.submitting
                    : status === 'redirecting'
                      ? pay.redirecting
                      : paymentLink
                        ? pay.continue
                        : f.submit}
                </button>
                <p className="mt-4 text-xs text-muted">{f.privacy}</p>
              </div>
            </form>
          )}
          </div>
        </Container>
      </section>
    </>
  )
}
