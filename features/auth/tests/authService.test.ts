import { describe, it, expect, vi, beforeEach } from 'vitest'
import { SupabaseService } from '../server/authService'
import { createMockSupabaseClient } from '../../../integrations/supabase/tests/supabaseMock'
import { testUserProfile } from './builders/profileBuilder'
import type { SupabaseClient } from '@supabase/supabase-js'
import { testAuthError, testSession } from './builders/sessionBuilder'
import { testUser } from './builders/userBuilder'

// Mock the supabase client module
vi.mock('@/integrations/supabaseClient', () => ({
  supabase: createMockSupabaseClient(),
}))

describe('SupabaseService', () => {
  let authService: SupabaseService
  let mockClient: SupabaseClient

  beforeEach(() => {
    // Reset and get fresh mock client
    vi.clearAllMocks()
    mockClient = createMockSupabaseClient()
    authService = new SupabaseService()
      // Replace the internal client with our mock
      ; (authService as any).client = mockClient
  })

  describe('getSession', () => {
    it('should return session when user is authenticated', async () => {
      const mockSession = testSession().build()
      vi.spyOn(mockClient.auth, 'getSession').mockResolvedValue({
        data: { session: mockSession },
        error: null,
      })

      const result = await authService.getSession()

      expect(result.session).toEqual(mockSession)
      expect(result.error).toBeNull()
    })

    it('should return null session when user is not authenticated', async () => {
      vi.spyOn(mockClient.auth, 'getSession').mockResolvedValue({
        data: { session: null },
        error: null,
      })

      const result = await authService.getSession()

      expect(result.session).toBeNull()
      expect(result.error).toBeNull()
    })

    it('should return error when session fetch fails', async () => {
      const mockError = testAuthError()
        .withMessage('Session fetch failed')
        .build()

      vi.spyOn(mockClient.auth, 'getSession').mockResolvedValue({
        data: { session: null },
        error: mockError,
      })

      const result = await authService.getSession()

      expect(result.error).toEqual(mockError)
    })
  })

  describe('signIn', () => {
    it('should sign in successfully when profile exists', async () => {
      const mockUser = testUser().withEmail('test@example.com').build()
      const mockSession = testSession().withUser(mockUser).build()

      // Mock successful auth
      vi.spyOn(mockClient.auth, 'signInWithPassword').mockResolvedValue({
        data: { user: mockUser, session: mockSession },
        error: null,
      })

      // Mock profile exists - THIS IS HOW YOU MOCK DATABASE CHECKS
      vi.spyOn(authService, 'checkUserProfileExists').mockResolvedValue(true)

      const result = await authService.signIn('test@example.com', 'password123')

      expect(result.error).toBeNull()
      expect(result.data.user).toEqual(mockUser)
      expect(authService.checkUserProfileExists).toHaveBeenCalledWith(
        mockUser.id,
      )
    })

    it('should fail when profile does not exist', async () => {
      const mockUser = testUser().build()

      vi.spyOn(mockClient.auth, 'signInWithPassword').mockResolvedValue({
        data: { user: mockUser, session: testSession().build() },
        error: null,
      })

      // Mock profile DOES NOT exist - DATABASE CHECK
      vi.spyOn(authService, 'checkUserProfileExists').mockResolvedValue(false)
      vi.spyOn(mockClient.auth, 'signOut').mockResolvedValue({ error: null })

      const result = await authService.signIn('test@example.com', 'password123')

      expect(result.error).toBeDefined()
      expect(result.error?.message).toContain(
        'contact your system administrator',
      )
      expect(mockClient.auth.signOut).toHaveBeenCalled()
    })

    it('should return error on invalid credentials', async () => {
      const mockError = testAuthError()
        .withMessage('Invalid login credentials')
        .withStatus(401)
        .build()

      vi.spyOn(mockClient.auth, 'signInWithPassword').mockResolvedValue({
        data: { user: null, session: null },
        error: mockError,
      })

      const result = await authService.signIn('wrong@example.com', 'wrongpass')

      expect(result.error).toEqual(mockError)
    })
  })

  describe('signUp', () => {
    it('should create user and profile successfully', async () => {
      const mockUser = testUser()
        .withEmail('newuser@example.com')
        .withMetadata({ username: 'newuser', fullName: 'New User' })
        .build()

      // Mock successful auth signup
      vi.spyOn(mockClient.auth, 'signUp').mockResolvedValue({
        data: { user: mockUser, session: testSession().build() },
        error: null,
      })

      // Mock profile creation - THIS IS HOW YOU MOCK DATABASE INSERTS
      const mockProfile = testUserProfile()
        .withUsername('newuser')
        .withFullName('New User')
        .build()
      vi.spyOn(authService, 'createUserProfile').mockResolvedValue(mockProfile)

      const result = await authService.signUp({
        email: 'newuser@example.com',
        username: 'newuser',
        fullName: 'New User',
        password: 'password123',
      })

      expect(result.error).toBeNull()
      expect(result.data.user).toEqual(mockUser)
      expect(authService.createUserProfile).toHaveBeenCalledWith(mockUser.id, {
        email: 'newuser@example.com',
        username: 'newuser',
        fullName: 'New User',
      })
    })

    it('should rollback auth when profile creation fails', async () => {
      const mockUser = testUser().build()

      vi.spyOn(mockClient.auth, 'signUp').mockResolvedValue({
        data: { user: mockUser, session: testSession().build() },
        error: null,
      })

      // Mock profile creation failure - DATABASE INSERT FAILS
      vi.spyOn(authService, 'createUserProfile').mockResolvedValue(null)
      vi.spyOn(mockClient.auth, 'signOut').mockResolvedValue({ error: null })

      const result = await authService.signUp({
        email: 'test@example.com',
        username: 'testuser',
        fullName: 'Test User',
        password: 'password123',
      })

      expect(result.error).toBeDefined()
      expect(result.error?.message).toContain('profile setup failed')
      expect(mockClient.auth.signOut).toHaveBeenCalled()
    })
  })

  describe('checkUserProfileExists', () => {
    it('should return true when profile exists', async () => {
      // THIS IS HOW YOU MOCK DATABASE QUERIES
      const mockFrom = vi.fn(() => ({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: [{ id: 'profile-123', user_uid: 'user-123' }],
          error: null,
        }),
      }))

      mockClient.from = mockFrom as any

      const result = await authService.checkUserProfileExists('user-123')

      expect(result).toBe(true)
      expect(mockFrom).toHaveBeenCalledWith('profiles')
    })

    it('should return false when profile does not exist', async () => {
      // Mock empty result - NO PROFILE FOUND
      const mockFrom = vi.fn(() => ({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: [],
          error: null,
        }),
      }))

      mockClient.from = mockFrom as any

      const result = await authService.checkUserProfileExists('user-123')

      expect(result).toBe(false)
    })

    it('should return false on database error', async () => {
      // Mock database error
      const mockFrom = vi.fn(() => ({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Database error' },
        }),
      }))

      mockClient.from = mockFrom as any

      const result = await authService.checkUserProfileExists('user-123')

      expect(result).toBe(false)
    })
  })

  describe('createUserProfile', () => {
    it('should create profile successfully', async () => {
      const expectedProfile = {
        id: 'new-profile-123',
        user_uid: 'user-123',
        username: 'testuser',
        fullName: 'Test User',
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      // THIS IS HOW YOU MOCK DATABASE INSERTS
      const mockFrom = vi.fn(() => ({
        insert: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: expectedProfile,
          error: null,
        }),
      }))

      mockClient.from = mockFrom as any

      const result = await authService.createUserProfile({
        email: 'test@example.com',
        username: 'testuser',
        fullName: 'Test User',
      })

      expect(result).toEqual(expectedProfile)
      expect(mockFrom).toHaveBeenCalledWith('profiles')
    })

    it('should return null on insert error', async () => {
      // Mock insert failure
      const mockFrom = vi.fn(() => ({
        insert: vi.fn().mockReturnThis(),
        select: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Insert failed', code: '23505' },
        }),
      }))

      mockClient.from = mockFrom as any

      const result = await authService.createUserProfile('user-123', {
        email: 'test@example.com',
        username: 'testuser',
        fullName: 'Test User',
      })

      expect(result).toBeNull()
    })
  })

  describe('getUserProfile', () => {
    it('should retrieve user profile successfully', async () => {
      const mockProfile = testUserProfile()
        .withUsername('johndoe')
        .withFullName('John Doe')
        .build()

      // Mock database query
      const mockFrom = vi.fn(() => ({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: [mockProfile],
          error: null,
        }),
      }))

      mockClient.from = mockFrom as any

      const result = await authService.getUserProfile('user-123')

      expect(result).toEqual(mockProfile)
    })

    it('should return null when profile not found', async () => {
      const mockFrom = vi.fn(() => ({
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: [],
          error: null,
        }),
      }))

      mockClient.from = mockFrom as any

      const result = await authService.getUserProfile('nonexistent-user')

      expect(result).toBeNull()
    })
  })

  describe('signOut', () => {
    it('should sign out successfully', async () => {
      vi.spyOn(mockClient.auth, 'signOut').mockResolvedValue({ error: null })

      const result = await authService.signOut()

      expect(result.error).toBeNull()
      expect(mockClient.auth.signOut).toHaveBeenCalled()
    })

    it('should return error on signout failure', async () => {
      const mockError = testAuthError().withMessage('Signout failed').build()

      vi.spyOn(mockClient.auth, 'signOut').mockResolvedValue({
        error: mockError,
      })

      const result = await authService.signOut()

      expect(result.error).toEqual(mockError)
    })
  })

  describe('isAuthenticated', () => {
    it('should return true when user is authenticated', async () => {
      vi.spyOn(authService, 'getCurrentUser').mockResolvedValue(
        testSession().build(),
      )

      const result = await authService.isAuthenticated()

      expect(result).toBe(true)
    })

    it('should return false when user is not authenticated', async () => {
      vi.spyOn(authService, 'getCurrentUser').mockResolvedValue(null)

      const result = await authService.isAuthenticated()

      expect(result).toBe(false)
    })
  })
})

// TODO: Add integration tests with Supabase local setup for more realistic testing
