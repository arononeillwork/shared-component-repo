import type { AuthError, Session } from '@supabase/supabase-js'
import { testUser } from './userBuilder'

// Builders for Supabase Session and AuthError objects

export class SessionBuilder {
  private session: Partial<Session> = {
    access_token: 'test-access-token',
    refresh_token: 'test-refresh-token',
    expires_in: 3600,
    token_type: 'bearer',
    user: testUser().build(),
  }

  withUser(user: Session['user']): this {
    this.session.user = user
    return this
  }

  withAccessToken(token: string): this {
    this.session.access_token = token
    return this
  }

  withExpiresIn(seconds: number): this {
    this.session.expires_in = seconds
    return this
  }

  build(): Session {
    return this.session as Session
  }
}

export class AuthErrorBuilder {
  private error: Partial<AuthError> = {
    message: 'Test error',
    name: 'AuthError',
    status: 400,
  }

  withMessage(message: string): this {
    this.error.message = message
    return this
  }

  withStatus(status: number): this {
    this.error.status = status
    return this
  }

  withName(name: string): this {
    this.error.name = name
    return this
  }

  build(): AuthError {
    return this.error as AuthError
  }
}

// Helper factory functions
export const testSession = () => new SessionBuilder()
export const testAuthError = () => new AuthErrorBuilder()
