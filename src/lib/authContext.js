import { createContext, useContext } from 'react'

export const AuthContext = createContext({
  session: null,
  user: null,
  profile: null,
  loading: false,
  isPreview: false,
  previewHeader: null,
  signInWithProvider: async () => {},
  signInWithEmail: async () => {},
  signOut: async () => {},
  saveProfile: async () => {},
  refreshProfile: async () => null,
})

export function useAuth() {
  return useContext(AuthContext)
}