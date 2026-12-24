/* eslint-disable react-refresh/only-export-components -- build-time only, never hot-reloaded */
// Renders one page to HTML at build time. Used by scripts/prerender.mjs.
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import './i18n'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext'

export { SEO_PAGES, SITE_URL } from './content/seo'
export { langFromPath, localePath } from './lib/locale'

export async function render(url: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <AuthProvider>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </AuthProvider>
    </StrictMode>,
    {
      // Keep every section in place instead of streaming large ones in later
      progressiveChunkSize: Infinity,
      onError(err) {
        throw err
      },
    },
  )
  return new Response(prelude).text()
}
