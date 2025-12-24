export type User = {
  email: string
  fullName: string
  organization: string
}

export type UserProfile = User & {
  id: string
  user_uid: string
  createdAt: Date
  updatedAt: Date
}

export type CreateUserProfile = Omit<
  UserProfile,
  'id' | 'user_uid' | 'createdAt' | 'updatedAt'
> & {
  password: string
}
