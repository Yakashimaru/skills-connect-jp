import { Link } from 'react-router-dom'
import { usePremiumContent } from '../../content/premium'
import { useLocalePath } from '../../lib/locale'
import { useHydrated } from '../../lib/useHydrated'
import { GUIDE_LINKS } from '../../content/guideLinks'
import { useLegalContent } from '../../content/legal'
import { SITE_NAME_BY_LANG } from '../../content/seo'
import { StorageImage } from './Sections'

export default function SiteFooter() {
  const c = usePremiumContent()
  const to = useLocalePath()
  const hydrated = useHydrated()
  const { l, lang } = useLegalContent()
  const legal = [
    { to: '/terms', label: l.footer.terms },
    { to: '/privacy', label: l.footer.privacy },
    { to: '/legal', label: l.footer.notice },
  ]
  const links = [
    { to: '/philosophy', label: c.nav.philosophy },
    { to: '/services', label: c.nav.services },
    { to: '/testimonials', label: c.nav.testimonials },
    { to: '/apply', label: c.nav.apply },
  ]

  return (
    <footer className="bg-ink font-body text-ivory/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[2fr_1fr_1.5fr] lg:px-10">
        <div>
          <StorageImage
            name="logo.png"
            loading="lazy"
            alt={SITE_NAME_BY_LANG[lang]}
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
        <div>
          <p className="eyebrow mb-5">{c.guides.topics}</p>
          <ul className="space-y-3 text-sm">
            {GUIDE_LINKS.map(g => (
              <li key={g.path}>
                <Link to={to(g.path)} className="hover:text-gold-light">
                  {g[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-xs tracking-wide text-ivory/40 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>
            © {hydrated && `${new Date().getFullYear()} `}{SITE_NAME_BY_LANG[lang]}. {c.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map(item => (
              <li key={item.to}>
                <Link to={to(item.to)} className="hover:text-ivory">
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
