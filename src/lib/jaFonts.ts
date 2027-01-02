// Full Japanese web fonts, for Japanese pages only. A prerendered page brings
// small fonts with just its own characters (scripts/ja-fonts.mjs), so there
// the full ones wait until it has loaded. The browser then downloads only the
// parts needed for text the small fonts lack.
export const PAGE_FONTS_ID = 'page-fonts'
export const JA_FONTS_ID = 'ja-fonts'
export const JA_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400..600&family=Noto+Serif+JP:wght@400..500&display=swap'

function addFullFonts() {
  if (document.getElementById(JA_FONTS_ID)) return
  const link = document.createElement('link')
  link.id = JA_FONTS_ID
  link.rel = 'stylesheet'
  link.href = JA_FONTS_URL
  document.head.append(link)
}

export function loadJaFonts() {
  if (document.getElementById(PAGE_FONTS_ID) && document.readyState !== 'complete') {
    window.addEventListener('load', addFullFonts, { once: true })
  } else {
    addFullFonts()
  }
}
