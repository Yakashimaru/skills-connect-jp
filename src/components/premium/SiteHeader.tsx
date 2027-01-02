import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { PREMIUM_LANGS, usePremiumContent } from '../../content/premium'
import { localePath, stripLang, useLang, useLocalePath } from '../../lib/locale'
import { SITE_NAME_BY_LANG } from '../../content/seo'
import { StorageImage } from './Sections'

// Real links, so search engines can follow them to the other language
function LangToggle() {
  const current = useLang()
  const { pathname, search } = useLocation()
  return (
    <div className="flex items-center gap-2 text-[0.72rem] tracking-[0.15em]">
      {PREMIUM_LANGS.map((l, i) => (
        <span key={l.code} className="flex items-center gap-2">
          {i > 0 && <span className="text-ivory/30">/</span>}
          <Link
            to={{ pathname: localePath(stripLang(pathname), l.code), search }}
            hrefLang={l.code}
            lang={l.code}
            className={current === l.code ? 'text-gold-light' : 'text-ivory/60 hover:text-ivory'}
            aria-current={current === l.code ? 'true' : undefined}
          >
            {l.label}
          </Link>
        </span>
      ))}
    </div>
  )
}

export default function SiteHeader() {
  const lang = useLang()
  const c = usePremiumContent()
  const { pathname } = useLocation()
  const to = useLocalePath()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Transparent over the home hero, solid everywhere else / once scrolled
  const overHero = stripLang(pathname) === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/philosophy', label: c.nav.philosophy },
    { to: '/services', label: c.nav.services },
    { to: '/testimonials', label: c.nav.testimonials },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 font-body transition-colors duration-300 ${
        overHero ? 'bg-transparent text-ivory' : 'bg-ink/95 text-ivory backdrop-blur border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to={to('/')} aria-label="NOW GLOBAL">
          <StorageImage
            name="logo.png"
            alt={SITE_NAME_BY_LANG[lang]}
            width={600}
            height={225}
            className="h-12 w-auto"
            fallback={<span className="whitespace-nowrap font-display text-xl tracking-[0.12em] md:text-2xl">NOW GLOBAL</span>}
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={to(l.to)}
              className={({ isActive }) =>
                `text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors hover:text-gold-light ${
                  isActive ? 'text-gold-light' : 'text-ivory/80'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LangToggle />
          <Link to={to('/apply')} className="btn-gold px-6 py-3">
            {c.nav.apply}
          </Link>
        </div>

        <div className="flex items-center gap-5 lg:hidden">
          <LangToggle />
          <button
            className="text-[0.72rem] uppercase tracking-[0.2em]"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
          >
            {open ? c.nav.close : c.nav.menu}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink px-6 pb-10 pt-4 lg:hidden">
          <nav className="flex flex-col">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={to(l.to)}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-display text-2xl text-ivory"
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-4">
            <Link to={to('/apply')} onClick={() => setOpen(false)} className="btn-gold w-full">
              {c.nav.apply}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
