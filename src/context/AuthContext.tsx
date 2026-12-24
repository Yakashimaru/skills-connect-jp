import { createContext, startTransition, useContext, useState, useEffect } from 'react'
import type { User } from '@supabase/supabase-js'
import * as authService from '../lib/auth'
import { getProfile, updateProfile } from '../lib/profiles'
import type { Profile, UserType } from '../lib/types'

interface AuthContextType {
  user: User | null
  profile: Profile | null
  isLoggedIn: boolean
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signUp: (email: string, password: string, name: string, userType: UserType) => Promise<{ error: string | null; needsConfirmation: boolean }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  isLoggedIn: false,
  loading: true,
  signIn: async () => ({ error: null }),
  signUp: async () => ({ error: null, needsConfirmation: false }),
  signOut: async () => {},
  refreshProfile: async () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  // The first update is a transition because it can arrive before a prerendered
  // page has hydrated; an urgent update would make React discard its HTML.
  useEffect(() => {
    authService.getSession().then(async (session) => {
      const currentUser = session?.user ?? null
      const currentProfile = currentUser ? await getProfile(currentUser.id) : null
      startTransition(() => {
        setUser(currentUser)
        if (currentUser) setProfile(currentProfile)
        setLoading(false)
      })
    })

    const { data: { subscription } } = authService.onAuthStateChange(async (u) => {
      setUser(u)
      if (u) {
        const p = await getProfile(u.id)
        const lastOnline = p?.last_online ? new Date(p.last_online).getTime() : 0
        if (Date.now() - lastOnline > 5 * 60 * 1000) {
          await updateProfile(u.id, { last_online: new Date().toISOString() } as Partial<Profile>)
        }
        setProfile(p)
      } else {
        setProfile(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    const { error } = await authService.signIn(email, password)
    return { error: error?.message ?? null }
  }

  const signUp = async (email: string, password: string, name: string, userType: UserType) => {
    const { data, error } = await authService.signUp(email, password, name, userType)
    return { error: error?.message ?? null, needsConfirmation: !error && !data?.session }
  }

  const refreshProfile = async () => {
    if (user) setProfile(await getProfile(user.id))
  }

  const signOut = async () => {
    await authService.signOut()
    setUser(null)
    setProfile(null)
  }

  return (
    <AuthContext.Provider value={{ user, profile, isLoggedIn: !!user, loading, signIn, signUp, signOut, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
