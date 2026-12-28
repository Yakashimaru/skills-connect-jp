import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { LANG_KEY, useLang } from '../../lib/locale'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'

// Only Japanese pages need these: the rules alone are over 100 KB
const JA_FONTS =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600&family=Noto+Serif+JP:wght@400;500&display=swap'

export default function PremiumLayout() {
  const lang = useLang()

  // Keep <html lang> in sync so the browser picks Japanese glyphs and fonts
  useEffect(() => {
    document.documentElement.lang = lang
    // Remember the choice for the next visit (see main.tsx) and the legacy
    // pages. Chinese exists only on the legacy pages, so leave it alone.
    try {
      if (!(lang === 'en' && localStorage.getItem(LANG_KEY)?.startsWith('zh'))) localStorage.setItem(LANG_KEY, lang)
    } catch {
      // Storage is blocked; the URL still sets the language
    }
  }, [lang])

  return (
    <div className="min-h-screen bg-paper font-body text-ink antialiased">
      {lang === 'ja' && <link rel="stylesheet" href={JA_FONTS} precedence="default" />}
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
