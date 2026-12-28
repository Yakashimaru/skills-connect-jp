// The premium site's language comes from the URL: English at /services,
// Japanese at /ja/services. Each language has its own address so search
// engines can index both.
import { useLocation } from 'react-router-dom'

export type Lang = 'en' | 'ja'

/** Where the last-used language is saved. i18next's default key, which the
 *  legacy pages read. */
export const LANG_KEY = 'i18nextLng'

export function langFromPath(pathname: string): Lang {
  return /^\/ja(\/|$)/.test(pathname) ? 'ja' : 'en'
}

/** '/ja/services' -> '/services', '/ja' -> '/' */
export function stripLang(pathname: string) {
  return langFromPath(pathname) === 'ja' ? pathname.slice(3) || '/' : pathname
}

/** ('/services', 'ja') -> '/ja/services'. `path` has no language prefix. */
export function localePath(path: string, lang: Lang) {
  if (lang === 'en') return path
  return path === '/' ? '/ja' : `/ja${path}`
}

export function useLang(): Lang {
  return langFromPath(useLocation().pathname)
}

/** Returns a function that turns '/apply' into the current language's URL */
export function useLocalePath() {
  const lang = useLang()
  return (path: string) => localePath(path, lang)
}
