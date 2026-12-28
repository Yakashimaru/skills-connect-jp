import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import PremiumLayout from './components/premium/PremiumLayout'
import { GUIDE_LINKS } from './content/guideLinks'
import { stripLang } from './lib/locale'

// Premium membership site
const PremiumHome  = lazy(() => import('./pages/premium/Home'))
const Philosophy   = lazy(() => import('./pages/premium/Philosophy'))
const Services     = lazy(() => import('./pages/premium/Services'))
const Members      = lazy(() => import('./pages/premium/Members'))
const Testimonials = lazy(() => import('./pages/premium/Testimonials'))
const Apply        = lazy(() => import('./pages/premium/Apply'))
const Guide        = lazy(() => import('./pages/premium/Guide'))
const NotFound     = lazy(() => import('./pages/premium/NotFound'))
const Legal        = lazy(() => import('./pages/premium/Legal'))

// Legacy skills marketplace
const LegacyLayout = lazy(() => import('./components/LegacyLayout'))
const ProtectedRoute = lazy(() => import('./components/ProtectedRoute'))
const Skills       = lazy(() => import('./pages/Skills'))
const Social       = lazy(() => import('./pages/Social'))
const ProfilePage  = lazy(() => import('./pages/ProfilePage'))
const Chat         = lazy(() => import('./pages/Chat'))
const Meetups      = lazy(() => import('./pages/Meetups'))
const Dashboard    = lazy(() => import('./pages/Dashboard'))
const Contact      = lazy(() => import('./pages/Contact'))
const HowItWorks   = lazy(() => import('./pages/HowItWorks'))
const EditProfile  = lazy(() => import('./pages/EditProfile'))
const Login        = lazy(() => import('./pages/Login'))
const Signup       = lazy(() => import('./pages/Signup'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'))
const ResetPassword  = lazy(() => import('./pages/ResetPassword'))
const AuthCallback   = lazy(() => import('./pages/AuthCallback'))
const Subscribe      = lazy(() => import('./pages/Subscribe'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  // Switching language keeps the reader's place on the page
  const page = stripLang(pathname)
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    } else {
      try {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView()
      } catch {}
    }
  }, [page, hash])
  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          {/* English at /services, Japanese at /ja/services.
              Public pages are prerendered from src/content/seo.ts. Any other
              new route also needs a rewrite in vercel.json, or loading it
              directly returns a 404. */}
          <Route path="ja?" element={<PremiumLayout />}>
            <Route index element={<PremiumHome />} />
            <Route path="philosophy" element={<Philosophy />} />
            <Route path="services" element={<Services />} />
            {/* Membership and Experiences pages are hidden for now; restore the
                routes and nav links to bring them back */}
            <Route path="membership" element={<Navigate to="/" replace />} />
            <Route path="about" element={<Navigate to="/" replace />} />
            <Route path="coaches" element={<Navigate to="/" replace />} />
            {/* Private, code-gated; not linked from the nav */}
            <Route path="members" element={<Members />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="experiences" element={<Navigate to="/" replace />} />
            <Route path="apply" element={<Apply />} />
            <Route path="consultation" element={<Navigate to="/apply" replace />} />
            {GUIDE_LINKS.map(g => (
              <Route key={g.path} path={g.path.slice(1)} element={<Guide path={g.path} />} />
            ))}
            <Route path="terms" element={<Legal doc="terms" />} />
            <Route path="privacy" element={<Legal doc="privacy" />} />
            <Route path="legal" element={<Legal doc="notice" />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route element={<LegacyLayout />}>
            <Route path="/discover" element={<Navigate to="/skills" replace />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/social" element={<Social />} />
            <Route path="/profile/:id" element={<ProfilePage />} />
            <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
            <Route path="/meetups" element={<Meetups />} />
            <Route path="/events" element={<Meetups />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/edit-profile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
            <Route path="/subscribe" element={<Subscribe />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}

export default App
