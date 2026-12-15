import { createContext } from 'react'
import type { Session } from '@supabase/supabase-js'
import type { Profile } from '../lib/types'

export interface SignUpInput {
  fullName: string
  email: string
  password: string
  phone: string
  city: string
  state: string
  notifyEnabled: boolean
}

export interface AuthContextValue {
  session: Session | null
  profile: Profile | null
  loading: boolean
  isAuthenticated: boolean
  isModeratorOrAdmin: boolean
  isAdmin: boolean
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signUp: (input: SignUpInput) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
