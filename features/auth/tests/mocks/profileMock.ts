import { vi } from 'vitest'

// Mock helpers for profile-related Supabase operations

// Helper to mock successful profile query
export function mockProfileExists(mockClient: any, userId: string) {
  const fromMock = vi.fn(() => ({
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    limit: vi.fn().mockResolvedValue({
      data: [{ id: 'profile-123', user_uid: userId }],
      error: null,
    }),
  }))

  mockClient.from = fromMock
  return { data: [{ id: 'profile-123', user_uid: userId }], error: null }
}

// Helper to mock profile does not exist
export function mockProfileNotExists(mockClient: any) {
  const fromMock = vi.fn(() => ({
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    limit: vi.fn().mockResolvedValue({
      data: [],
      error: null,
    }),
  }))

  mockClient.from = fromMock
  return { data: [], error: null }
}

// Helper to mock profile creation
export function mockProfileCreation(
  mockClient: any,
  profile: { user_uid: string; username: string; full_name: string },
) {
  const fromMock = vi.fn(() => ({
    insert: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({
      data: { id: 'new-profile-123', ...profile },
      error: null,
    }),
  }))

  mockClient.from = fromMock
}

// Helper to mock profile update
export function mockProfileUpdate(
  mockClient: any,
  userId: string,
  updates: Record<string, any>,
) {
  const fromMock = vi.fn(() => ({
    update: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    single: vi.fn().mockResolvedValue({
      data: { id: 'profile-123', user_uid: userId, ...updates },
      error: null,
    }),
  }))

  mockClient.from = fromMock
}

// Helper to mock profile deletion
export function mockProfileDeletion(mockClient: any) {
  const fromMock = vi.fn(() => ({
    delete: vi.fn().mockReturnThis(),
    eq: vi.fn().mockResolvedValue({
      data: null,
      error: null,
    }),
  }))

  mockClient.from = fromMock
}

// Helper to mock database error
export function mockDatabaseError(mockClient: any, errorMessage: string) {
  const fromMock = vi.fn(() => ({
    select: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    limit: vi.fn().mockResolvedValue({
      data: null,
      error: { message: errorMessage, code: 'DB_ERROR' },
    }),
  }))

  mockClient.from = fromMock
}
