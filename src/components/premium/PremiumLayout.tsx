import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLang } from '../../lib/locale'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'

export default function PremiumLayout() {
  const { i18n } = useTranslation()
  const lang = useLang()

  // Keep <html lang> in sync so the browser picks Japanese glyphs and fonts
  useEffect(() => {
    document.documentElement.lang = lang
    // Remember the choice for the next visit (see main.tsx) and the legacy
    // pages. Chinese exists only on the legacy pages, so leave it alone.
    const saved = i18n.resolvedLanguage
    if (saved !== lang && !(saved === 'zh' && lang === 'en')) i18n.changeLanguage(lang)
  }, [lang, i18n])

  return (
    <div className="min-h-screen bg-paper font-body text-ink antialiased">
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
