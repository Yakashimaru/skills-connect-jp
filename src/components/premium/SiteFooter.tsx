import { Link } from 'react-router-dom'
import { usePremiumContent } from '../../content/premium'
import { CONTACT_EMAIL, useLegalContent } from '../../content/legal'
import { StorageImage } from './Sections'

export default function SiteFooter() {
  const c = usePremiumContent()
  const { l } = useLegalContent()
  const legal = [
    { to: '/terms', label: l.footer.terms },
    { to: '/privacy', label: l.footer.privacy },
    { to: '/legal', label: l.footer.notice },
  ]
  const links = [
    { to: '/philosophy', label: c.nav.philosophy },
    { to: '/services', label: c.nav.services },
    { to: '/about', label: c.nav.about },
    { to: '/testimonials', label: c.nav.testimonials },
    { to: '/apply', label: c.nav.apply },
  ]

  return (
    <footer className="bg-ink font-body text-ivory/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[2fr_1fr] lg:px-10">
        <div>
          <StorageImage
            name="logo.png"
            alt="NOW GLOBAL"
            width={600}
            height={225}
            className="h-16 w-auto"
            fallback={<p className="font-display text-3xl tracking-[0.12em] text-ivory">NOW GLOBAL</p>}
          />
          <p className="mt-4 max-w-xs font-display text-xl italic text-ivory/60">{c.footer.tagline}</p>
          <p className="mt-8 text-sm">
            <span className="text-ivory/50">{l.footer.contact}: </span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold-light">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <div>
          <p className="eyebrow mb-5">{c.footer.explore}</p>
          <ul className="space-y-3 text-sm">
            {links.map(l => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-xs tracking-wide text-ivory/40 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>
            © {new Date().getFullYear()} NOW GLOBAL. {c.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map(item => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
