import type {
  SupabaseClient,
  Session,
  AuthChangeEvent,
  AuthError,
} from '@supabase/supabase-js'
import type { UserProfile, CreateUserProfile } from '../models/profileModel'
import { supabase } from '@common-lib/integrations/supabase/supabaseClient'
import { BaseService } from '@common-lib/integrations/supabase/BaseService'

export class AuthService extends BaseService<UserProfile> {
  private authClient: SupabaseClient['auth']

  constructor() {
    super(supabase, 'profiles')
    this.authClient = supabase.auth
  }

  // #region ✅ Auth Methods

  async getSession(): Promise<SessionResult> {
    const { data, error } = await this.authClient.getSession()
    return { session: data.session, error }
  }

  async signOut(): Promise<SignOutResult> {
    const { error } = await this.authClient.signOut()
    return { error }
  }

  async signIn(email: string, password: string): Promise<AuthResult> {
    const { data, error } = await this.authClient.signInWithPassword({
      email,
      password,
    })

    if (error || !data.user) {
      return { data, error }
    }

    const profileExists = await this.#checkUserProfileExists(data.user.id)
    if (!profileExists) {
      await this.authClient.signOut()
      return {
        data: null,
        error: {
          message:
            'Unable to sign in. Please contact your system administrator for assistance.',
          name: 'ProfileCreationError',
          status: 500,
        } as any,
      }
    }

    return { data, error }
  }

  async signUp(profileData: CreateUserProfile): Promise<AuthResult> {
    const { data, error } = await this.authClient.signUp({
      email: profileData.email,
      password: profileData.password,
    })

    if (error || !data.user) {
      return { data, error }
    }

    const newUserProfile: Omit<CreateUserProfile, 'password'> = {
      email: profileData.email,
      fullName: profileData.fullName,
      organization: profileData.organization,
    }

    const profile = await this.create(newUserProfile)

    if (!profile) {
      await this.authClient.signOut()
      return {
        data: null,
        error: {
          message:
            'Account created but profile setup failed. Please contact your system administrator for assistance.',
          name: 'ProfileCreationError',
          status: 500,
        } as any,
      }
    }

    return { data, error }
  }

  async signInWithGoogle(): Promise<AuthResult> {
    const redirectTo =
      typeof window !== 'undefined' ? `${window.location.origin}/` : '/'

    const { data, error } = await this.authClient.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
      },
    })
    return { data, error }
  }

  // #endregion

  onAuthStateChange(
    callback: (event: AuthChangeEvent, session: Session | null) => void,
  ) {
    return this.authClient.onAuthStateChange(callback)
  }

  async getCurrentUser(): Promise<Session | null> {
    const {
      data: { session },
    } = await this.authClient.getSession()
    return session
  }

  async isAuthenticated(): Promise<boolean> {
    const user = await this.getCurrentUser()
    return !!user
  }

  async #checkUserProfileExists(userId: string): Promise<boolean> {
    const profiles = await this.getAll({ user_uid: userId })
    return profiles.length > 0
  }

  async getUserProfile(userId: string): Promise<UserProfile | null> {
    const profiles = await this.getAll({ user_uid: userId })
    return profiles[0] || null
  }

  getAuthUIClient(): SupabaseClient {
    return this.client
  }
}

export const authService = new AuthService()

type SessionResult = {
  session: Session | null
  error: AuthError | null
}

type SignOutResult = {
  error: AuthError | null
}

type AuthResult = {
  data: any
  error: AuthError | null
}
