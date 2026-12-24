import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import './i18n'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext'
import { localePath } from './lib/locale'

const { pathname, search, hash } = window.location
const params = new URLSearchParams(search)

// Send returning Japanese readers to the Japanese version of the two addresses
// that carry no language choice: the bare domain, and the page Stripe returns
// to after payment. Any other URL is shown in the language it names.
function prefersJapanese() {
  try {
    return !!localStorage.getItem('i18nextLng')?.startsWith('ja')
  } catch {
    return false
  }
}
if ((pathname === '/' || (pathname === '/apply' && params.has('paid'))) && prefersJapanese()) {
  window.history.replaceState(null, '', localePath(pathname, 'ja') + search + hash)
}

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  </StrictMode>
)

// Reuse the prerendered HTML when it is for exactly this page. The two apply
// form parameters change what is shown, so those visits render from scratch.
if (root.dataset.prerendered === window.location.pathname && !params.has('paid') && !params.has('programme')) {
  hydrateRoot(root, app)
} else {
  document.head.querySelectorAll('[data-prerendered]').forEach(el => el.remove())
  createRoot(root).render(app)
}
