import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { Clock3, X } from 'lucide-react'
import { authConfigured } from './config/auth.js'
import RequireAuth from './auth/RequireAuth.jsx'
import AboutPage from './components/AboutPage.jsx'
import AccountDashboard from './components/AccountDashboard.jsx'
import ContactPage from './components/ContactPage.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import HomePage from './components/HomePage.jsx'
import ModulePage from './components/ModulePage.jsx'
import PracticePage from './components/PracticePage.jsx'
import ProgramPage from './components/ProgramPage.jsx'
import Trainer from './pages/Trainer.jsx'
import TrainerProgramHome from './pages/TrainerProgramHome.jsx'
import TrainerTeams from './pages/TrainerTeams.jsx'
import NotFound from './pages/NotFound.jsx'
import Privacy from './pages/Privacy.jsx'
import TrainerNavigation from './components/TrainerNavigation.jsx'
import TrainerProgramLayout from './components/TrainerProgramLayout.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import Careers from './pages/Careers.jsx'
import { features, getStatus } from './config/rollout.js'
import { divisions as divisionContent } from './data/divisions.js'
import { getProgram, getProgramBySlug } from './data/programs/index.js'
import TeaserPage from './pages/TeaserPage.jsx'
import { site } from './data/site.js'
import { getMaintenanceSchedule } from './lib/maintenanceSchedule.js'

const AuthProvider = features.login && authConfigured
  ? lazy(() => import('./lib/auth.js').then((module) => ({ default: module.AuthProvider })))
  : null
let MockAuthProvider = null
let PreviewRoutes = null
if (import.meta.env.DEV) {
  MockAuthProvider = lazy(() => import('./dev/MockAuthProvider.jsx').then((module) => ({ default: module.MockAuthProvider })))
  PreviewRoutes = lazy(() => import('./dev/PreviewRoutes.jsx'))
}
const Teaching = lazy(() => import('./pages/Teaching.jsx'))
const Books = lazy(() => import('./pages/Books.jsx'))
const Business = lazy(() => import('./pages/Business.jsx'))
const LoginPage = lazy(() => import('./components/AuthPage.jsx'))
const AuthCallback = lazy(() => import('./pages/AuthCallback.jsx'))
const Onboarding = lazy(() => import('./pages/Onboarding.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))

function AuthRoute({ children }) {
  if (!features.login || !authConfigured) return <NotFound />
  return <Suspense fallback={<p className="wrap" role="status">Loading account page…</p>}>{children}</Suspense>
}

function DivisionRoute({ id, Page }) {
  const status = getStatus(id)
  const division = divisionContent.find((item) => item.id === id)

  if (!division || status === 'hidden') return <NotFound />
  if (status === 'teaser') return <TeaserPage division={division} />

  return (
    <Suspense fallback={<p className="wrap" role="status">Loading page…</p>}>
      <Page />
    </Suspense>
  )
}

function TrainerRoute({ children }) {
  const status = getStatus('trainer')
  const trainer = divisionContent.find((item) => item.id === 'trainer')

  if (!trainer || status === 'hidden') return <NotFound />
  if (status === 'teaser') return <TeaserPage division={trainer} />
  return children
}

function LegacyTrainerRedirect({ section }) {
  const [searchParams] = useSearchParams()
  const requestedProgram = searchParams.get('p')

  if (!requestedProgram) return <Navigate to="/trainer" replace />

  const program = getProgram(requestedProgram) ?? getProgramBySlug(requestedProgram)
  const programSlug = program?.slug ?? requestedProgram
  return <Navigate to={`/trainer/${encodeURIComponent(programSlug)}/${section}`} replace />
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

function WhatsAppDevNotice() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem('qubion-whatsapp-dev-note-dismissed') === 'true'
    } catch {
      return false
    }
  })

  if (!import.meta.env.DEV || String(site.whatsapp || '').trim() || dismissed) return null

  const dismiss = () => {
    try {
      window.sessionStorage.setItem('qubion-whatsapp-dev-note-dismissed', 'true')
    } catch {}
    setDismissed(true)
  }

  return (
    <aside className="whatsapp-dev-note" role="status">
      <span>WhatsApp number missing in src/data/site.js</span>
      <button type="button" aria-label="Dismiss WhatsApp setup notice" onClick={dismiss}>
        <X aria-hidden="true" />
      </button>
    </aside>
  )
}

function AuthDevNotice() {
  if (!import.meta.env.DEV || !features.login || authConfigured) return null
  return <aside className="auth-dev-note" role="status">Login is enabled, but Supabase environment values are missing.</aside>
}

function MaintenanceNotice() {
  const [isScheduled, setIsScheduled] = useState(() => getMaintenanceSchedule().isActive)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    let timer
    let activeWindowKey = null

    const updateSchedule = () => {
      const schedule = getMaintenanceSchedule()
      setIsScheduled(schedule.isActive)
      if (schedule.isActive && schedule.windowKey !== activeWindowKey) {
        activeWindowKey = schedule.windowKey
        setDismissed(false)
      }
      timer = window.setTimeout(updateSchedule, schedule.msUntilNextBoundary)
    }

    const syncSchedule = () => {
      window.clearTimeout(timer)
      updateSchedule()
    }

    updateSchedule()
    document.addEventListener('visibilitychange', syncSchedule)
    window.addEventListener('focus', syncSchedule)

    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', syncSchedule)
      window.removeEventListener('focus', syncSchedule)
    }
  }, [])

  if (!isScheduled || dismissed) return null

  return (
    <aside className="maintenance-notice" role="status" aria-labelledby="maintenance-notice-title">
      <div className="maintenance-notice-heading">
        <span className="maintenance-notice-icon" aria-hidden="true"><Clock3 /></span>
        <h2 id="maintenance-notice-title">Website Maintenance Notice</h2>
        <button type="button" aria-label="Close maintenance notice" onClick={() => setDismissed(true)}>
          <X aria-hidden="true" />
        </button>
      </div>
      <p>Our website is under maintenance daily from <strong>10:50 PM to 12:00 AM IST</strong>.</p>
      <p>If some content or data is not visible during this time, please wait patiently. The website will be back to normal shortly.</p>
      <p>Thank you for your understanding!</p>
      <p className="maintenance-notice-signoff">— Team QUBION</p>
    </aside>
  )
}

function Layout() {
  const { pathname } = useLocation()
  const isProgramPage = /^\/trainer\/[^/]+(?:\/(?:syllabus|practice))?\/?$/.test(pathname) && pathname !== '/trainer/teams'
  const isTrainerPage = getStatus('trainer') === 'live' && (pathname === '/trainer'
    || pathname.startsWith('/trainer/')
    || pathname === '/program'
    || pathname.startsWith('/program/')
    || pathname === '/practice'
    || (features.progress && pathname.startsWith('/account')))

  return (
    <>
      <AuthDevNotice />
      <WhatsAppDevNotice />
      <ScrollToTop />
      <MaintenanceNotice />
      <Header />
      {isTrainerPage && !isProgramPage && <TrainerNavigation />}
      <main id="top" className="edu-page">
        <Outlet />
      </main>
      <Footer />
      {pathname !== '/program' && <WhatsAppButton />}
    </>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const routes = (
    <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="trainer" element={<TrainerRoute><Trainer /></TrainerRoute>} />
          <Route path="trainer/teams" element={features.teams ? <TrainerRoute><TrainerTeams /></TrainerRoute> : <NotFound />} />
          <Route path="trainer/:programSlug" element={<TrainerRoute><TrainerProgramLayout /></TrainerRoute>}>
            <Route index element={<TrainerProgramHome />} />
            <Route path="syllabus" element={<ProgramPage />} />
            <Route path="practice" element={<PracticePage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="teaching" element={<DivisionRoute id="teaching" Page={Teaching} />} />
          <Route path="books" element={<DivisionRoute id="books" Page={Books} />} />
          <Route path="program" element={<TrainerRoute><LegacyTrainerRedirect section="syllabus" /></TrainerRoute>} />
          <Route path="program/:slug" element={<TrainerRoute><ModulePage /></TrainerRoute>} />
          <Route path="practice" element={<TrainerRoute><LegacyTrainerRedirect section="practice" /></TrainerRoute>} />
          <Route path="about" element={<AboutPage />} />
          <Route path="careers" element={<TrainerRoute><Careers /></TrainerRoute>} />
          <Route path="business" element={<DivisionRoute id="business" Page={Business} />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="account/*" element={features.progress ? <TrainerRoute><AccountDashboard /></TrainerRoute> : <Navigate to="/trainer" replace />} />
          <Route path="progress/*" element={<Navigate to="/trainer" replace />} />
          <Route path="login" element={<AuthRoute><LoginPage /></AuthRoute>} />
          {import.meta.env.DEV && PreviewRoutes && (
            <Route path="preview/*" element={(
              <Suspense fallback={<p className="wrap" role="status">Loading preview…</p>}>
                <PreviewRoutes />
              </Suspense>
            )} />
          )}
          <Route path="signup" element={features.login && authConfigured ? <Navigate to="/login?mode=signup" replace /> : <NotFound />} />
          <Route path="auth/callback" element={<AuthRoute><AuthCallback /></AuthRoute>} />
          <Route path="onboarding" element={<AuthRoute><RequireAuth onboarding><Onboarding /></RequireAuth></AuthRoute>} />
          <Route path="profile" element={<AuthRoute><RequireAuth><Profile /></RequireAuth></AuthRoute>} />
          <Route path="edu" element={<Navigate to="/" replace />} />
          <Route path="edu/courses" element={<Navigate to="/program" replace />} />
          <Route path="edu/daily-mcqs" element={<Navigate to="/practice" replace />} />
          <Route path="edu/*" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
    </Routes>
  )

  if (import.meta.env.DEV && pathname.startsWith('/preview/') && MockAuthProvider) {
    return (
      <Suspense fallback={<p className="wrap" role="status">Loading preview…</p>}>
        <MockAuthProvider>{routes}</MockAuthProvider>
      </Suspense>
    )
  }

  return AuthProvider ? (
    <Suspense fallback={<p className="wrap" role="status">Loading account support…</p>}>
      <AuthProvider>{routes}</AuthProvider>
    </Suspense>
  ) : routes
}
