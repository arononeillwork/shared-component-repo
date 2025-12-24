import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignIn from '../client/SignIn'
import { authService } from '../server/authService'
import { testAuthError } from './builders/sessionBuilder'

// Mock authService
vi.mock('../server/authService', () => ({
  authService: {
    signIn: vi.fn(),
    signInWithGoogle: vi.fn(),
  },
}))

describe('SignIn Component', () => {
  const mockOnToggleSignUp = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render sign in form', () => {
    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    expect(screen.getByText('Sign in to your account')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Sign in with Google' }),
    ).toBeInTheDocument()
  })

  it('should show validation error for invalid email', async () => {
    const user = userEvent.setup()
    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const emailInput = screen.getByRole('textbox', { name: /email/i })
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    await user.type(emailInput, 'invalid-email')
    await user.click(submitButton)

    await waitFor(() => {
      expect(
        screen.getByText('Please enter a valid email address'),
      ).toBeInTheDocument()
    })

    expect(authService.signIn).not.toHaveBeenCalled()
  })

  it('should show validation error for short password', async () => {
    const user = userEvent.setup()
    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const emailInput = screen.getByRole('textbox', { name: /email/i })
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, '12345')
    await user.click(submitButton)

    await waitFor(() => {
      expect(
        screen.getByText('Password must be at least 6 characters'),
      ).toBeInTheDocument()
    })

    expect(authService.signIn).not.toHaveBeenCalled()
  })

  it('should submit form with valid credentials', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signIn).mockResolvedValue({ error: null, data: {} })

    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const emailInput = screen.getByRole('textbox', { name: /email/i })
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(authService.signIn).toHaveBeenCalledWith(
        'test@example.com',
        'password123',
      )
    })
  })

  it('should display error message on sign in failure', async () => {
    const user = userEvent.setup()
    const mockError = testAuthError()
      .withMessage('Invalid login credentials')
      .build()

    vi.mocked(authService.signIn).mockResolvedValue({
      error: mockError,
      data: null,
    })

    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const emailInput = screen.getByRole('textbox', { name: /email/i })
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    await user.type(emailInput, 'wrong@example.com')
    await user.type(passwordInput, 'wrongpass')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Invalid login credentials')).toBeInTheDocument()
    })
  })

  it('should disable form fields while loading', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signIn).mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(() => resolve({ error: null, data: {} }), 100),
        ),
    )

    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const emailInput = screen.getByRole('textbox', { name: /email/i })
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    // Check loading state
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(emailInput).toBeDisabled()
    expect(passwordInput).toBeDisabled()
    expect(submitButton).toBeDisabled()

    // Wait for completion
    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
    })
  })

  it('should toggle remember me checkbox', async () => {
    const user = userEvent.setup()
    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const rememberMeCheckbox = screen.getByRole('checkbox', {
      name: /remember me/i,
    })

    expect(rememberMeCheckbox).not.toBeChecked()

    await user.click(rememberMeCheckbox)
    expect(rememberMeCheckbox).toBeChecked()

    await user.click(rememberMeCheckbox)
    expect(rememberMeCheckbox).not.toBeChecked()
  })

  it('should handle Google sign in', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signInWithGoogle).mockResolvedValue({
      error: null,
      data: {},
    })

    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const googleButton = screen.getByRole('button', {
      name: 'Sign in with Google',
    })

    await user.click(googleButton)

    await waitFor(() => {
      expect(authService.signInWithGoogle).toHaveBeenCalled()
    })
  })

  it('should display error on Google sign in failure', async () => {
    const user = userEvent.setup()
    const mockError = testAuthError()
      .withMessage('Google authentication failed')
      .build()

    vi.mocked(authService.signInWithGoogle).mockResolvedValue({
      error: mockError,
      data: null,
    })

    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const googleButton = screen.getByRole('button', {
      name: 'Sign in with Google',
    })

    await user.click(googleButton)

    await waitFor(() => {
      expect(
        screen.getByText('Google authentication failed'),
      ).toBeInTheDocument()
    })
  })

  it('should call onToggleSignUp when sign up link is clicked', async () => {
    const user = userEvent.setup()
    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const signUpLink = screen.getByRole('button', { name: 'Sign Up' })

    await user.click(signUpLink)

    expect(mockOnToggleSignUp).toHaveBeenCalledTimes(1)
  })

  it('should handle unexpected errors gracefully', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signIn).mockRejectedValue(new Error('Network error'))

    render(<SignIn onToggleSignUp={mockOnToggleSignUp} />)

    const emailInput = screen.getByRole('textbox', { name: /email/i })
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(
        screen.getByText('An unexpected error occurred'),
      ).toBeInTheDocument()
    })
  })
})
