import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SignUp from '../client/SignUp'
import { authService } from '../server/authService'
import { testAuthError } from './builders/sessionBuilder'

// Mock authService
vi.mock('../server/authService', () => ({
  authService: {
    signUp: vi.fn(),
    signInWithGoogle: vi.fn(),
  },
}))

describe('SignUp Component', () => {
  const mockOnToggleSignIn = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render sign up form', () => {
    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    expect(screen.getByText('Create your account')).toBeInTheDocument()
    expect(screen.getByText('Full Name')).toBeInTheDocument()
    expect(screen.getByText('Username')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getAllByText('Password')[0]).toBeInTheDocument()
    expect(screen.getByText('Confirm Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument()
  })

  it('should show validation errors for invalid inputs', async () => {
    const user = userEvent.setup()
    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const submitButton = screen.getByRole('button', { name: 'Sign up' })
    await user.click(submitButton)

    await waitFor(() => {
      expect(
        screen.getByText('Please enter a valid email address'),
      ).toBeInTheDocument()
      expect(
        screen.getByText('Password must be at least 8 characters'),
      ).toBeInTheDocument()
    })
  })

  it('should validate password requirements', async () => {
    const user = userEvent.setup()
    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const passwordInput = screen.getAllByLabelText(/^Password$/i)[0]
    const submitButton = screen.getByRole('button', { name: 'Sign up' })

    // Password without uppercase
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(
        screen.getByText('Password must contain at least one uppercase letter'),
      ).toBeInTheDocument()
    })
  })

  it('should validate password confirmation match', async () => {
    const user = userEvent.setup()
    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const fullNameInput = screen.getByPlaceholderText('John Doe')
    const usernameInput = screen.getByPlaceholderText('johndoe')
    const emailInput = screen.getByPlaceholderText('john@example.com')
    const passwordInput = screen.getAllByLabelText(/^Password$/i)[0]
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign up' })

    await user.type(fullNameInput, 'John Doe')
    await user.type(usernameInput, 'johndoe')
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password456')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText("Passwords don't match")).toBeInTheDocument()
    })
  })

  it('should submit form with valid data', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signUp).mockResolvedValue({ error: null, data: {} })

    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const fullNameInput = screen.getByPlaceholderText('John Doe')
    const usernameInput = screen.getByPlaceholderText('johndoe')
    const emailInput = screen.getByPlaceholderText('john@example.com')
    const passwordInput = screen.getAllByLabelText(/^Password$/i)[0]
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign up' })

    await user.type(fullNameInput, 'John Doe')
    await user.type(usernameInput, 'johndoe')
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(authService.signUp).toHaveBeenCalledWith(
        'john@example.com',
        'Password123',
        'johndoe',
        'John Doe',
      )
    })
  })

  it('should display success message after successful sign up', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signUp).mockResolvedValue({ error: null, data: {} })

    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const fullNameInput = screen.getByPlaceholderText('John Doe')
    const usernameInput = screen.getByPlaceholderText('johndoe')
    const emailInput = screen.getByPlaceholderText('john@example.com')
    const passwordInput = screen.getAllByLabelText(/^Password$/i)[0]
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign up' })

    await user.type(fullNameInput, 'John Doe')
    await user.type(usernameInput, 'johndoe')
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Check your email')).toBeInTheDocument()
      expect(
        screen.getByText(/We've sent you a confirmation link/i),
      ).toBeInTheDocument()
    })
  })

  it('should display error message on sign up failure', async () => {
    const user = userEvent.setup()
    const mockError = testAuthError()
      .withMessage('Email already registered')
      .build()

    vi.mocked(authService.signUp).mockResolvedValue({
      error: mockError,
      data: null,
    })

    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const fullNameInput = screen.getByPlaceholderText('John Doe')
    const usernameInput = screen.getByPlaceholderText('johndoe')
    const emailInput = screen.getByPlaceholderText('john@example.com')
    const passwordInput = screen.getAllByLabelText(/^Password$/i)[0]
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign up' })

    await user.type(fullNameInput, 'John Doe')
    await user.type(usernameInput, 'johndoe')
    await user.type(emailInput, 'existing@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Email already registered')).toBeInTheDocument()
    })
  })

  it('should disable form while loading', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signUp).mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(() => resolve({ error: null, data: {} }), 100),
        ),
    )

    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const fullNameInput = screen.getByPlaceholderText('John Doe')
    const usernameInput = screen.getByPlaceholderText('johndoe')
    const emailInput = screen.getByPlaceholderText('john@example.com')
    const passwordInput = screen.getAllByLabelText(/^Password$/i)[0]
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign up' })

    await user.type(fullNameInput, 'John Doe')
    await user.type(usernameInput, 'johndoe')
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)

    expect(screen.getByText('Creating account...')).toBeInTheDocument()
    expect(fullNameInput).toBeDisabled()
    expect(submitButton).toBeDisabled()

    await waitFor(() => {
      expect(screen.queryByText('Creating account...')).not.toBeInTheDocument()
    })
  })

  it('should call onToggleSignIn from success screen', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signUp).mockResolvedValue({ error: null, data: {} })

    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const fullNameInput = screen.getByPlaceholderText('John Doe')
    const usernameInput = screen.getByPlaceholderText('johndoe')
    const emailInput = screen.getByPlaceholderText('john@example.com')
    const passwordInput = screen.getAllByLabelText(/^Password$/i)[0]
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i)
    const submitButton = screen.getByRole('button', { name: 'Sign up' })

    await user.type(fullNameInput, 'John Doe')
    await user.type(usernameInput, 'johndoe')
    await user.type(emailInput, 'john@example.com')
    await user.type(passwordInput, 'Password123')
    await user.type(confirmPasswordInput, 'Password123')
    await user.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Check your email')).toBeInTheDocument()
    })

    const backButton = screen.getByRole('button', { name: 'Back to Sign In' })
    await user.click(backButton)

    expect(mockOnToggleSignIn).toHaveBeenCalledTimes(1)
  })

  it('should handle Google sign up', async () => {
    const user = userEvent.setup()
    vi.mocked(authService.signInWithGoogle).mockResolvedValue({
      error: null,
      data: {},
    })

    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const googleButton = screen.getByRole('button', {
      name: 'Sign up with Google',
    })

    await user.click(googleButton)

    await waitFor(() => {
      expect(authService.signInWithGoogle).toHaveBeenCalled()
    })
  })

  it('should call onToggleSignIn when sign in link is clicked', async () => {
    const user = userEvent.setup()
    render(<SignUp onToggleSignIn={mockOnToggleSignIn} />)

    const signInLink = screen.getByRole('button', { name: 'Sign In' })

    await user.click(signInLink)

    expect(mockOnToggleSignIn).toHaveBeenCalledTimes(1)
  })
})
