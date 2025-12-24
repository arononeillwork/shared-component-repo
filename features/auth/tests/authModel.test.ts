import { describe, it, expect } from 'vitest'
import {
  signInSchema,
  signUpSchema,
  type SignInFormData,
  type SignUpFormData,
} from '../models/authModel'

describe('authModel - Zod Schemas', () => {
  describe('signInSchema', () => {
    it('should validate valid sign in data with email', () => {
      const validData: SignInFormData = {
        emailOrUsername: 'test@example.com',
        password: 'password123',
        rememberMe: true,
      }

      const result = signInSchema.safeParse(validData)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toEqual(validData)
      }
    })

    it('should validate valid sign in data with username', () => {
      const validData: SignInFormData = {
        emailOrUsername: 'testuser',
        password: 'password123',
        rememberMe: true,
      }

      const result = signInSchema.safeParse(validData)

      expect(result.success).toBe(true)
    })

    it('should validate without rememberMe (optional)', () => {
      const validData = {
        emailOrUsername: 'test@example.com',
        password: 'password123',
      }

      const result = signInSchema.safeParse(validData)

      expect(result.success).toBe(true)
    })

    it('should reject invalid format (neither email nor username)', () => {
      const invalidData = {
        emailOrUsername: 'ab', // Too short for username
        password: 'password123',
      }

      const result = signInSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Please enter a valid email or username',
        )
      }
    })

    it('should reject empty emailOrUsername', () => {
      const invalidData = {
        emailOrUsername: '',
        password: 'password123',
      }

      const result = signInSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].path).toContain('emailOrUsername')
      }
    })

    it('should reject password shorter than 6 characters', () => {
      const invalidData = {
        email: 'test@example.com',
        password: '12345',
      }

      const result = signInSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Password must be at least 6 characters',
        )
      }
    })

    it('should accept password exactly 6 characters', () => {
      const validData = {
        email: 'test@example.com',
        password: '123456',
      }

      const result = signInSchema.safeParse(validData)

      expect(result.success).toBe(true)
    })
  })

  describe('signUpSchema', () => {
    it('should validate valid sign up data', () => {
      const validData: SignUpFormData = {
        email: 'newuser@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        username: 'newuser',
        fullName: 'New User',
      }

      const result = signUpSchema.safeParse(validData)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toEqual(validData)
      }
    })

    it('should reject invalid email', () => {
      const invalidData = {
        email: 'invalid-email',
        password: 'Password123',
        confirmPassword: 'Password123',
        username: 'testuser',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Please enter a valid email address',
        )
      }
    })

    it('should reject password shorter than 8 characters', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Pass12',
        confirmPassword: 'Pass12',
        username: 'testuser',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Password must be at least 8 characters',
        )
      }
    })

    it('should reject password without uppercase letter', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        username: 'testuser',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        const passwordError = result.error.issues.find(
          (issue) => issue.path[0] === 'password',
        )
        expect(passwordError?.message).toBe(
          'Password must contain at least one uppercase letter',
        )
      }
    })

    it('should reject password without lowercase letter', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'PASSWORD123',
        confirmPassword: 'PASSWORD123',
        username: 'testuser',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        const passwordError = result.error.issues.find(
          (issue) => issue.path[0] === 'password',
        )
        expect(passwordError?.message).toBe(
          'Password must contain at least one lowercase letter',
        )
      }
    })

    it('should reject password without number', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Password',
        confirmPassword: 'Password',
        username: 'testuser',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        const passwordError = result.error.issues.find(
          (issue) => issue.path[0] === 'password',
        )
        expect(passwordError?.message).toBe(
          'Password must contain at least one number',
        )
      }
    })

    it('should reject mismatched passwords', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Password456',
        username: 'testuser',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Passwords don't match")
        expect(result.error.issues[0].path).toContain('confirmPassword')
      }
    })

    it('should reject username shorter than 3 characters', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        username: 'ab',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Username must be at least 3 characters',
        )
      }
    })

    it('should reject username longer than 20 characters', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        username: 'a'.repeat(21),
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Username must be at most 20 characters',
        )
      }
    })

    it('should reject username with special characters', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        username: 'user@name',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Username can only contain letters, numbers, and underscores',
        )
      }
    })

    it('should accept username with underscores', () => {
      const validData = {
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        username: 'user_name_123',
        fullName: 'Test User',
      }

      const result = signUpSchema.safeParse(validData)

      expect(result.success).toBe(true)
    })

    it('should reject fullName shorter than 2 characters', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'Password123',
        confirmPassword: 'Password123',
        username: 'testuser',
        fullName: 'A',
      }

      const result = signUpSchema.safeParse(invalidData)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Full name must be at least 2 characters',
        )
      }
    })
  })
})
