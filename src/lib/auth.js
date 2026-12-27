import { createElement, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { authConfigured } from '../config/auth.js'
import { AuthContext } from './authContext.js'

export { useAuth } from './authContext.js'
export { consumeAuthNext, getSafeNext, rememberAuthNext } from './authRedirect.js'

let supabasePromise

export async function getAuthClient() {
  if (!authConfigured) return null
  supabasePromise ??= import('./supabase.js').then((module) => module.default)
  return supabasePromise
}

function providerKey(provider) {
  return provider === 'linkedin' ? 'linkedin_oidc' : provider
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(authConfigured)
  const userRef = useRef(null)
  const profileRequest = useRef(0)

  const loadProfile = useCallback(async (client, user, trackLoading = true) => {
    const requestId = ++profileRequest.current
    if (!user) {
      userRef.current = null
      setProfile(null)
      setLoading(false)
      return null
    }

    userRef.current = user
    if (trackLoading) {
      setProfile(null)
      setLoading(true)
    }
    try {
      const { data, error } = await client
        .from('profiles')
        .select('id, display_name, avatar_id, goal, updated_at')
        .eq('id', user.id)
        .maybeSingle()
      if (error) throw error
      if (requestId === profileRequest.current) setProfile(data ?? null)
      return data ?? null
    } catch {
      if (requestId === profileRequest.current) setProfile(null)
      return null
    } finally {
      if (trackLoading && requestId === profileRequest.current) setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!authConfigured) return undefined

    let active = true
    let subscription

    getAuthClient().then(async (client) => {
      if (!active || !client) return

      const authState = client.auth.onAuthStateChange((_event, nextSession) => {
        if (!active) return
        setSession(nextSession)
        setProfile(null)
        setLoading(Boolean(nextSession?.user))
        window.setTimeout(() => {
          if (active) void loadProfile(client, nextSession?.user ?? null)
        }, 0)
      })
      subscription = authState.data.subscription

      const { data, error } = await client.auth.getSession()
      if (!active) return
      if (error) throw error
      setSession(data.session)
      await loadProfile(client, data.session?.user ?? null)
    }).catch(() => {
      if (active) setLoading(false)
    })

    return () => {
      active = false
      subscription?.unsubscribe()
    }
  }, [loadProfile])

  const signInWithProvider = useCallback(async (provider) => {
    const client = await getAuthClient()
    if (!client) throw new Error('Account sign-in is unavailable.')
    const { data, error } = await client.auth.signInWithOAuth({
      provider: providerKey(provider),
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
    if (error) throw error
    return data
  }, [])

  const signInWithEmail = useCallback(async (email) => {
    const client = await getAuthClient()
    if (!client) throw new Error('Account sign-in is unavailable.')
    const { data, error } = await client.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    })
    if (error) throw error
    return data
  }, [])

  const signOut = useCallback(async () => {
    const client = await getAuthClient()
    if (!client) return
    const { error } = await client.auth.signOut()
    if (error) throw error
  }, [])

  const saveProfile = useCallback(async (profileData) => {
    const client = await getAuthClient()
    if (!client || !profileData?.id) throw new Error('Your profile could not be saved. Please log in again.')
    const { error } = await client.from('profiles').upsert(profileData)
    if (error) throw error
  }, [])

  const refreshProfile = useCallback(async () => {
    const client = await getAuthClient()
    return client ? loadProfile(client, userRef.current, false) : null
  }, [loadProfile])

  const value = useMemo(() => ({
    session,
    user: session?.user ?? null,
    profile,
    loading,
    signInWithProvider,
    signInWithEmail,
    signOut,
    saveProfile,
    refreshProfile,
  }), [session, profile, loading, signInWithProvider, signInWithEmail, signOut, saveProfile, refreshProfile])

  return createElement(AuthContext.Provider, { value }, children)
}