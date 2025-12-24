import type { UserProfile } from '@common-lib/features/auth/models/profileModel'

export class UserProfileBuilder {
  private profile: UserProfile = {
    id: 'profile-123',
    user_uid: 'profile-123',
    email: 'test@example.com',
    fullName: 'Test User',
    organization: 'Test Organization',
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  withId(user_uid: string): this {
    this.profile = { ...this.profile, user_uid }
    return this
  }

  withFullName(fullName: string): this {
    this.profile = { ...this.profile, fullName }
    return this
  }

  withCreatedAt(date: Date): this {
    this.profile = { ...this.profile, createdAt: date }
    return this
  }

  withUpdatedAt(date: Date): this {
    this.profile = { ...this.profile, updatedAt: date }
    return this
  }

  build(): UserProfile {
    return this.profile
  }
}

// Helper factory function
export const testUserProfile = () => new UserProfileBuilder()
