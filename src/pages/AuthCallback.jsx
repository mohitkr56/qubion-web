import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/authContext.js'
import { consumeAuthNext, getSafeNext } from '../lib/authRedirect.js'
import PageMetadata from '../components/PageMetadata.jsx'

const metadata = {
  title: 'Signing in | QUBION Trainer',
  description: 'Complete sign-in to your QUBION Trainer account.',
}

export default function AuthCallback() {
  const { user, profile, loading } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const handled = useRef(false)

  useEffect(() => {
    if (loading || handled.current) return
    handled.current = true
    if (!user) {
      navigate('/login', { replace: true })
      return
    }
    const requested = new URLSearchParams(location.search).get('next')
    const next = requested ? getSafeNext(requested) : consumeAuthNext()
    navigate(profile ? next : `/onboarding?next=${encodeURIComponent(next)}`, { replace: true })
  }, [loading, user, profile, location.search, navigate])

  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero auth-page">
        <div className="wrap"><p className="auth-loading" role="status">Signing you in…</p></div>
      </section>
    </>
  )
}