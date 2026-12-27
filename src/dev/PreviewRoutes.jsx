import { Link, useLocation } from 'react-router-dom'
import AuthPage from '../components/AuthPage.jsx'
import NotFound from '../pages/NotFound.jsx'
import Onboarding from '../pages/Onboarding.jsx'
import Profile from '../pages/Profile.jsx'
import { usePreviewAuth } from './MockAuthProvider.jsx'

const previewPages = [
  { path: '/preview/login', label: 'Login' },
  { path: '/preview/onboarding', label: 'Onboarding' },
  { path: '/preview/profile', label: 'Profile' },
]

export default function PreviewRoutes() {
  const { pathname } = useLocation()
  const { showLoggedInHeader, setShowLoggedInHeader } = usePreviewAuth()
  const page = pathname === '/preview/login'
    ? <AuthPage />
    : pathname === '/preview/onboarding'
      ? <Onboarding />
      : pathname === '/preview/profile'
        ? <Profile />
        : <NotFound />

  return (
    <>
      <div className="wrap preview-tools">
        <nav className="preview-page-links" aria-label="Development preview pages">
          {previewPages.map(({ path, label }) => (
            <Link key={path} to={path} aria-current={pathname === path ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <label className="preview-header-toggle" htmlFor="preview-header-toggle">
          <input
            id="preview-header-toggle"
            type="checkbox"
            checked={showLoggedInHeader}
            onChange={(event) => setShowLoggedInHeader(event.target.checked)}
          />
          Show logged-in header menu with the avatar
        </label>
      </div>
      {page}
    </>
  )
}