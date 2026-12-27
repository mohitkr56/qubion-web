import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { eduSiteCopy } from '../data/site.js'
import { useAuth } from '../lib/auth.js'
import PageMetadata from '../components/PageMetadata.jsx'
import ProfileForm from '../components/ProfileForm.jsx'

export default function Profile() {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [logoutMessage, setLogoutMessage] = useState('')

  const handleSignOut = async () => {
    try {
      const result = await signOut()
      if (result?.previewOnly) {
        setLogoutMessage(result.message)
        return
      }
      navigate('/', { replace: true })
    } catch {
      return
    }
  }

  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.profile} />
      <section className="edu-feature-hero auth-page">
        <div className="wrap">
          <div className="card auth-card profile-edit-card">
            <span className="tag">QUBION Trainer</span>
            <h1>Your profile</h1>
            <ProfileForm user={user} profile={profile} showEmail />
            <div className="profile-account-actions">
              <button className="btn ghost" type="button" onClick={handleSignOut}>Log out</button>
              <Link to="/contact?message=I%20would%20like%20to%20request%20deletion%20of%20my%20QUBION%20account.">Request account deletion</Link>
            </div>
            {logoutMessage && <p className="auth-message" role="status" aria-live="polite">{logoutMessage}</p>}
          </div>
        </div>
      </section>
    </>
  )
}