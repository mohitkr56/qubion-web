import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import supabase from '../lib/supabase.js'
import { eduSiteCopy } from '../data/site.js'
import PageMetadata from './PageMetadata.jsx'

export default function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [mode, setMode] = useState(searchParams.get('mode') === 'signup' ? 'signup' : 'login')
  const isSignup = mode === 'signup'
  const copy = eduSiteCopy.auth
  const metadata = eduSiteCopy.metadata.account
  const { session, loading } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setMode(searchParams.get('mode') === 'signup' ? 'signup' : 'login')
  }, [searchParams])

  const selectMode = (nextMode) => {
    setMode(nextMode)
    setMessage('')
    setConfirmPassword('')
    setSearchParams(nextMode === 'signup' ? { mode: 'signup' } : {}, { replace: true })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')

    if (!supabase) return
    if (isSignup && password !== confirmPassword) {
      setMessage(copy.passwordMismatch)
      return
    }

    setBusy(true)
    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/practice` },
        })
        if (error) throw error

        if (data.session) {
          navigate('/practice', { replace: true })
        } else {
          setMessage(copy.confirmationMessage)
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        navigate('/practice', { replace: true })
      }
    } catch (error) {
      setMessage(error.message || copy.genericError)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageMetadata metadata={metadata} />
      {loading ? (
        <section className="edu-feature-hero auth-page">
          <div className="wrap"><p role="status">{copy.loadingMessage}</p></div>
        </section>
      ) : session ? (
        <Navigate to="/practice" replace />
      ) : (
        <section className="edu-feature-hero auth-page">
          <div className="wrap">
            <div className="card auth-card">
              <span className="tag">{copy.eyebrow}</span>
              <div className="auth-mode-switch" role="group" aria-label={copy.modeLabel}>
                <button
                  className={isSignup ? '' : 'active'}
                  type="button"
                  aria-pressed={!isSignup}
                  onClick={() => selectMode('login')}
                >
                  {copy.loginLink}
                </button>
                <button
                  className={isSignup ? 'active' : ''}
                  type="button"
                  aria-pressed={isSignup}
                  onClick={() => selectMode('signup')}
                >
                  {copy.signupLink}
                </button>
              </div>
              <h1>{isSignup ? copy.signupHeading : copy.loginHeading}</h1>
              <p>{isSignup ? copy.signupDescription : copy.loginDescription}</p>
              {!supabase && <p className="auth-config-notice" role="status">{copy.configureNotice}</p>}
              <form className="form auth-form" onSubmit={handleSubmit}>
                <label htmlFor="auth-email">{copy.emailLabel}</label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  placeholder={copy.emailPlaceholder}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <label htmlFor="auth-password">{copy.passwordLabel}</label>
                <input
                  id="auth-password"
                  type="password"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  minLength={8}
                  placeholder={copy.passwordPlaceholder}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                {isSignup && (
                  <>
                    <label htmlFor="auth-confirm-password">{copy.confirmPasswordLabel}</label>
                    <input
                      id="auth-confirm-password"
                      type="password"
                      autoComplete="new-password"
                      minLength={8}
                      placeholder={copy.confirmPasswordPlaceholder}
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      required
                    />
                  </>
                )}
                {message && <p className="auth-message" role="status" aria-live="polite">{message}</p>}
                <button className="btn solid" type="submit" disabled={!supabase || busy}>
                  {busy ? copy.loadingButton : isSignup ? copy.signupButton : copy.loginButton}
                </button>
              </form>
            </div>
          </div>
        </section>
      )}
    </>
  )
}