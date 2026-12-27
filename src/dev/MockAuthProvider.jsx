import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AuthContext } from '../lib/authContext.js'

const PreviewControlsContext = createContext(null)

const mockUser = {
  id: 'preview-user',
  email: 'test@example.com',
  user_metadata: { full_name: 'Test User' },
}

const mockProfile = {
  display_name: 'Test User',
  avatar_id: 'cube-01',
  goal: 'Student',
}

const providerLabels = { google: 'Google', github: 'GitHub', linkedin: 'LinkedIn' }

export function usePreviewAuth() {
  return useContext(PreviewControlsContext)
}

export function MockAuthProvider({ children }) {
  const { pathname } = useLocation()
  const [showLoggedInHeader, setShowLoggedInHeader] = useState(false)
  const isOnboarding = pathname === '/preview/onboarding'
  const isProfile = pathname === '/preview/profile'
  const user = isOnboarding || isProfile ? mockUser : null
  const profile = isProfile ? mockProfile : null
  const signInWithProvider = useCallback(async (provider) => ({
    previewMessage: `Preview only: this would sign you in with ${providerLabels[provider] || provider}.`,
  }), [])
  const signInWithEmail = useCallback(async () => ({
    previewMessage: 'Preview only: this would sign you in with email.',
  }), [])
  const signOut = useCallback(async () => {
    setShowLoggedInHeader(false)
    return { previewOnly: true, message: 'Preview only' }
  }, [])
  const saveProfile = useCallback(async () => ({
    previewOnly: true,
    message: 'Saved (preview only)',
  }), [])
  const refreshProfile = useCallback(async () => profile, [profile])
  const previewHeader = useMemo(() => showLoggedInHeader
    ? { user: mockUser, profile: mockProfile }
    : null, [showLoggedInHeader])
  const authValue = useMemo(() => ({
    session: user ? { user } : null,
    user,
    profile,
    loading: false,
    isPreview: true,
    previewHeader,
    signInWithProvider,
    signInWithEmail,
    signOut,
    saveProfile,
    refreshProfile,
  }), [user, profile, previewHeader, signInWithProvider, signInWithEmail, signOut, saveProfile, refreshProfile])
  const controls = useMemo(() => ({ showLoggedInHeader, setShowLoggedInHeader }), [showLoggedInHeader])

  return (
    <PreviewControlsContext.Provider value={controls}>
      <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
    </PreviewControlsContext.Provider>
  )
}