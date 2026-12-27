import { useEffect, useState } from 'react'
import { AvatarPicker } from './Avatar.jsx'
import { useAuth } from '../lib/authContext.js'
import { avatars } from '../lib/avatars.js'

const goals = ['Student', 'Fresher', 'Career switcher', 'Working professional', 'Other']

export function validateDisplayName(value) {
  const name = typeof value === 'string' ? value.trim() : ''
  if (name.length < 2 || name.length > 40 || /[<>]/.test(name)) return ''
  return name
}

export function validateProfileData({ displayName, avatarId, goal }) {
  const cleanName = validateDisplayName(displayName)
  return {
    displayName: cleanName ? '' : 'Use 2 to 40 characters and do not include angle brackets.',
    avatar: avatars.some((avatar) => avatar.id === avatarId) ? '' : 'Choose an avatar.',
    goal: goals.includes(goal) ? '' : 'Choose what best describes you.',
  }
}

function providerDisplayName(user) {
  const metadata = user?.user_metadata ?? {}
  return typeof metadata.full_name === 'string' && metadata.full_name.trim()
    ? metadata.full_name.trim()
    : typeof metadata.name === 'string'
      ? metadata.name.trim()
      : ''
}

export default function ProfileForm({ user, profile, onSaved, showEmail = false }) {
  const { refreshProfile, saveProfile } = useAuth()
  const [displayName, setDisplayName] = useState(() => profile?.display_name ?? providerDisplayName(user))
  const [avatarId, setAvatarId] = useState(() => profile?.avatar_id ?? '')
  const [goal, setGoal] = useState(() => profile?.goal ?? '')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!profile) return
    setDisplayName(profile.display_name ?? '')
    setAvatarId(profile.avatar_id ?? '')
    setGoal(profile.goal ?? '')
  }, [profile])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const cleanName = validateDisplayName(displayName)
    const nextErrors = validateProfileData({ displayName, avatarId, goal })
    setErrors(nextErrors)
    setMessage('')
    if (Object.values(nextErrors).some(Boolean)) return

    setBusy(true)
    try {
      const result = await saveProfile({
        id: user.id,
        display_name: cleanName,
        avatar_id: avatarId,
        goal,
        updated_at: new Date().toISOString(),
      })
      setDisplayName(cleanName)
      setMessage(result?.message || 'Profile saved.')
      if (!result?.previewOnly) {
        onSaved?.()
        await refreshProfile()
      }
    } catch {
      setMessage('We could not save your profile. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="form profile-form" onSubmit={handleSubmit} noValidate>
      {showEmail && (
        <>
          <label htmlFor="profile-email">Email</label>
          <input id="profile-email" type="email" value={user?.email ?? ''} readOnly />
        </>
      )}

      <label htmlFor="profile-display-name">Display name</label>
      <input
        id="profile-display-name"
        type="text"
        autoComplete="name"
        minLength={2}
        maxLength={40}
        value={displayName}
        onChange={(event) => setDisplayName(event.target.value)}
        aria-invalid={Boolean(errors.displayName)}
        aria-describedby={errors.displayName ? 'profile-name-error' : undefined}
        required
      />
      {errors.displayName && <p id="profile-name-error" className="profile-field-error" aria-live="polite">{errors.displayName}</p>}

      <span className="profile-field-label">Avatar</span>
      <AvatarPicker value={avatarId} onChange={setAvatarId} error={errors.avatar} />

      <label htmlFor="profile-goal">What best describes you?</label>
      <select id="profile-goal" value={goal} onChange={(event) => setGoal(event.target.value)} aria-invalid={Boolean(errors.goal)} aria-describedby={errors.goal ? 'profile-goal-error' : undefined} required>
        <option value="">Choose one</option>
        {goals.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      {errors.goal && <p id="profile-goal-error" className="profile-field-error" aria-live="polite">{errors.goal}</p>}

      <p className="auth-message" role="status" aria-live="polite">{message}</p>
      <button className="btn solid" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button>
    </form>
  )
}