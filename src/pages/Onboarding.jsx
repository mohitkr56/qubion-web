import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { eduSiteCopy } from '../data/site.js'
import { useAuth } from '../lib/authContext.js'
import { getSafeNext } from '../lib/authRedirect.js'
import PageMetadata from '../components/PageMetadata.jsx'
import ProfileForm from '../components/ProfileForm.jsx'

export default function Onboarding() {
  const { user, profile } = useAuth()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [saved, setSaved] = useState(false)
  const nextPath = getSafeNext(searchParams.get('next'))

  useEffect(() => {
    if (!saved) return undefined
    const timeout = window.setTimeout(() => navigate(nextPath === '/onboarding' ? '/account' : nextPath, { replace: true }), 700)
    return () => window.clearTimeout(timeout)
  }, [saved, nextPath, navigate])

  if (profile && !saved) {
    return <Navigate to={nextPath === '/onboarding' ? '/account' : nextPath} replace />
  }

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.onboarding} />
      <section className="edu-feature-hero auth-page">
        <div className="wrap">
          <div className="card auth-card">
            <span className="tag">First-time setup</span>
            <h1>Set up your profile</h1>
            <p>Choose how your learning profile appears.</p>
            <ProfileForm user={user} profile={profile} onSaved={() => setSaved(true)} />
          </div>
        </div>
      </section>
    </>
  )
}