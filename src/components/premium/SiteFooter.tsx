import { Link } from 'react-router-dom'
import { usePremiumContent } from '../../content/premium'
import { useLocalePath } from '../../lib/locale'
import { useHydrated } from '../../lib/useHydrated'
import { StorageImage } from './Sections'

export default function SiteFooter() {
  const c = usePremiumContent()
  const to = useLocalePath()
  const hydrated = useHydrated()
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
            loading="lazy"
            alt="NOW GLOBAL"
            width={600}
            height={225}
            className="h-16 w-auto"
            fallback={<p className="font-display text-3xl tracking-[0.12em] text-ivory">NOW GLOBAL</p>}
          />
          <p className="mt-4 max-w-xs font-display text-xl italic text-ivory/60">{c.footer.tagline}</p>
        </div>
        <div>
          <p className="eyebrow mb-5">{c.footer.explore}</p>
          <ul className="space-y-3 text-sm">
            {links.map(l => (
              <li key={l.to}>
                <Link to={to(l.to)} className="hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs tracking-wide text-ivory/40 lg:px-10">
          © {hydrated && `${new Date().getFullYear()} `}NOW GLOBAL. {c.footer.rights}
        </p>
      </div>
    </footer>
  )
}
