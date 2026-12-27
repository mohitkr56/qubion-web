import { useEffect, useState } from 'react'
import { CircleUserRound } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../lib/authContext.js'
import { getSafeNext, rememberAuthNext } from '../lib/authRedirect.js'
import { site, eduSiteCopy } from '../data/site.js'
import PageMetadata from './PageMetadata.jsx'

export default function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [mode, setMode] = useState(searchParams.get('mode') === 'signup' ? 'signup' : 'login')
  const isSignup = mode === 'signup'
  const { user, profile, loading, isPreview, signInWithProvider, signInWithEmail } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const nextPath = getSafeNext(searchParams.get('next'))
  const metadata = eduSiteCopy.metadata.login

  useEffect(() => {
    setMode(searchParams.get('mode') === 'signup' ? 'signup' : 'login')
  }, [searchParams])

  useEffect(() => {
    if (isPreview || loading || !user) return
    navigate(profile ? nextPath : `/onboarding?next=${encodeURIComponent(nextPath)}`, { replace: true })
  }, [isPreview, loading, user, profile, nextPath, navigate])

  const selectMode = (nextMode) => {
    setMode(nextMode)
    setMessage('')
    setConsent(false)
    setSearchParams({ ...(nextPath !== '/account' ? { next: nextPath } : {}), ...(nextMode === 'signup' ? { mode: 'signup' } : {}) }, { replace: true })
  }

  const friendlyError = (error) => {
    const text = String(error?.message || '').toLowerCase()
    if (error?.status === 429 || text.includes('rate limit') || text.includes('too many')) {
      return 'Too many requests right now. Please wait a moment and try again.'
    }
    if (text.includes('invalid email') || text.includes('email address')) {
      return 'Enter a valid email address and try again.'
    }
    return 'We could not start sign-in. Please check your details and try again.'
  }

  const handleProvider = async (provider) => {
    setMessage('')
    if (isSignup && !consent) {
      setMessage('Agree to the Privacy Policy before continuing.')
      return
    }
    if (!isPreview) rememberAuthNext(nextPath)
    setBusy(true)
    try {
      const result = await signInWithProvider(provider)
      if (result?.previewMessage) {
        setMessage(result.previewMessage)
        setBusy(false)
      }
    } catch (error) {
      setMessage(friendlyError(error))
      setBusy(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    if (isSignup && !consent) {
      setMessage('Agree to the Privacy Policy before continuing.')
      return
    }
    const normalizedEmail = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setMessage('Enter a valid email address.')
      return
    }

    if (!isPreview) rememberAuthNext(nextPath)
    setBusy(true)
    try {
      const result = await signInWithEmail(normalizedEmail)
      setMessage(result?.previewMessage || 'Check your email for the login link.')
    } catch (error) {
      setMessage(friendlyError(error))
      setBusy(false)
      return
    } finally {
      setBusy(false)
    }
  }

  const providers = [
    { key: 'google', label: 'Google' },
    { key: 'github', label: 'GitHub' },
    { key: 'linkedin', label: 'LinkedIn' },
  ].filter(({ key }) => site.authProviders[key])

  return (
    <>
      <PageMetadata metadata={metadata} />
      <section className="edu-feature-hero auth-page">
        <div className="wrap">
          {loading || (user && !isPreview) ? <p role="status">Checking your account…</p> : (
            <div className="card auth-card">
              <span className="tag">QUBION Trainer account</span>
              <div className="auth-mode-switch" role="group" aria-label="Choose Log in or Create account">
                <button className={!isSignup ? 'active' : ''} type="button" aria-pressed={!isSignup} onClick={() => selectMode('login')}>Log in</button>
                <button className={isSignup ? 'active' : ''} type="button" aria-pressed={isSignup} onClick={() => selectMode('signup')}>Create account</button>
              </div>
              <h1>{isSignup ? 'Create your account' : 'Log in to QUBION Trainer'}</h1>
              <p>{isSignup ? 'Create an account to save your profile.' : 'Use a provider or an email login link to continue.'}</p>

              {isSignup && (
                <label className="auth-consent" htmlFor="auth-consent">
                  <input id="auth-consent" type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required />
                  <span>I agree to the <Link to="/privacy">Privacy Policy</Link>.</span>
                </label>
              )}

              {providers.length > 0 && (
                <div className="auth-provider-list" aria-label="Sign-in providers">
                  {providers.map((provider) => (
                    <button className="btn ghost auth-provider-button" key={provider.key} type="button" disabled={busy || (isSignup && !consent)} onClick={() => handleProvider(provider.key)}>
                      <CircleUserRound aria-hidden="true" />Continue with {provider.label}
                    </button>
                  ))}
                </div>
              )}

              {site.authProviders.email && (
                <form className="form auth-form" onSubmit={handleSubmit} noValidate>
                  <label htmlFor="auth-email">Email address</label>
                  <input id="auth-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                  <button className="btn solid" type="submit" disabled={busy || (isSignup && !consent)}>
                    {busy ? 'Please wait…' : 'Email me a login link'}
                  </button>
                </form>
              )}

              {!isSignup && <p className="auth-policy-note">By continuing you agree to the <Link to="/privacy">Privacy Policy</Link>.</p>}
              <p className="auth-reassurance">No password needed. We never post anything on your accounts.</p>
              <p className="auth-message" role="status" aria-live="polite">{message}</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}