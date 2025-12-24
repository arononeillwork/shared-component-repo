import type { User } from '@supabase/supabase-js'

export class UserBuilder {
  private user: Partial<User> = {
    id: 'test-user-id',
    email: 'test@example.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    app_metadata: {},
    user_metadata: {},
    aud: 'authenticated',
  }

  withId(id: string): this {
    this.user.id = id
    return this
  }

  withEmail(email: string): this {
    this.user.email = email
    return this
  }

  withMetadata(metadata: Record<string, any>): this {
    this.user.user_metadata = metadata
    return this
  }

  build(): User {
    return this.user as User
  }
}

export const testUser = () => new UserBuilder()
