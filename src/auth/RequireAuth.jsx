import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/authContext.js'
import { getSafeNext } from '../lib/authRedirect.js'

export default function RequireAuth({ children, onboarding = false }) {
  const { user, profile, loading } = useAuth()
  const location = useLocation()
  const currentPath = onboarding
    ? getSafeNext(new URLSearchParams(location.search).get('next'))
    : `${location.pathname}${location.search}`

  if (loading) return <p className="wrap auth-loading" role="status">Checking your account…</p>
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(currentPath)}`} replace />

  if (!onboarding && !profile) {
    return <Navigate to={`/onboarding?next=${encodeURIComponent(currentPath)}`} replace />
  }

  return children
}