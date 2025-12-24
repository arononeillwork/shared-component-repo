import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import AuthPage from '../client/AuthPage'
import { authService } from '../server/authService'
import { testSession } from './builders/sessionBuilder'

// Mock authService
vi.mock('../server/authService', () => ({
  authService: {
    getSession: vi.fn(),
    onAuthStateChange: vi.fn(),
  },
}))

// Mock child components
vi.mock('./Authentication', () => ({
  default: () => (
    <div data-testid="authentication-component">Authentication</div>
  ),
}))

vi.mock('@/features/home/client/HomePage', () => ({
  default: () => <div data-testid="homepage-component">HomePage</div>,
}))

describe('AuthPage Component', () => {
  const mockUnsubscribe = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(authService.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: mockUnsubscribe } },
    } as any)
  })

  it('should show loading spinner initially', () => {
    vi.mocked(authService.getSession).mockReturnValue(
      new Promise(() => {}), // Never resolves
    )

    render(<AuthPage />)

    expect(screen.getByRole('progressbar')).toBeInTheDocument()
  })

  it('should show authentication when no session exists', async () => {
    vi.mocked(authService.getSession).mockResolvedValue({
      session: null,
      error: null,
    })

    render(<AuthPage />)

    await waitFor(() => {
      expect(screen.getByTestId('authentication-component')).toBeInTheDocument()
    })

    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('should show homepage when session exists', async () => {
    const mockSession = testSession().build()

    vi.mocked(authService.getSession).mockResolvedValue({
      session: mockSession,
      error: null,
    })

    render(<AuthPage />)

    await waitFor(() => {
      expect(screen.getByTestId('homepage-component')).toBeInTheDocument()
    })

    expect(
      screen.queryByTestId('authentication-component'),
    ).not.toBeInTheDocument()
  })

  it('should set up auth state change listener', async () => {
    vi.mocked(authService.getSession).mockResolvedValue({
      session: null,
      error: null,
    })

    render(<AuthPage />)

    await waitFor(() => {
      expect(authService.onAuthStateChange).toHaveBeenCalled()
    })
  })

  it('should cleanup subscription on unmount', async () => {
    vi.mocked(authService.getSession).mockResolvedValue({
      session: null,
      error: null,
    })

    const { unmount } = render(<AuthPage />)

    await waitFor(() => {
      expect(authService.onAuthStateChange).toHaveBeenCalled()
    })

    unmount()

    expect(mockUnsubscribe).toHaveBeenCalled()
  })

  it('should update UI when auth state changes', async () => {
    let authChangeCallback: any = null

    vi.mocked(authService.getSession).mockResolvedValue({
      session: null,
      error: null,
    })

    vi.mocked(authService.onAuthStateChange).mockImplementation((callback) => {
      authChangeCallback = callback
      return {
        data: { subscription: { unsubscribe: mockUnsubscribe } },
      } as any
    })

    render(<AuthPage />)

    // Initially no session - should show authentication
    await waitFor(() => {
      expect(screen.getByTestId('authentication-component')).toBeInTheDocument()
    })

    // Simulate auth state change to signed in
    const mockSession = testSession().build()
    authChangeCallback('SIGNED_IN', mockSession)

    // Should now show homepage
    await waitFor(() => {
      expect(screen.getByTestId('homepage-component')).toBeInTheDocument()
    })
  })

  it('should handle auth state change to signed out', async () => {
    let authChangeCallback: any = null
    const mockSession = testSession().build()

    // Start with a session
    vi.mocked(authService.getSession).mockResolvedValue({
      session: mockSession,
      error: null,
    })

    vi.mocked(authService.onAuthStateChange).mockImplementation((callback) => {
      authChangeCallback = callback
      return {
        data: { subscription: { unsubscribe: mockUnsubscribe } },
      } as any
    })

    render(<AuthPage />)

    // Initially logged in - should show homepage
    await waitFor(() => {
      expect(screen.getByTestId('homepage-component')).toBeInTheDocument()
    })

    // Simulate sign out
    authChangeCallback('SIGNED_OUT', null)

    // Should now show authentication
    await waitFor(() => {
      expect(screen.getByTestId('authentication-component')).toBeInTheDocument()
    })
  })

  it('should not update state after component unmounts', async () => {
    let authChangeCallback: any = null

    vi.mocked(authService.getSession).mockResolvedValue({
      session: null,
      error: null,
    })

    vi.mocked(authService.onAuthStateChange).mockImplementation((callback) => {
      authChangeCallback = callback
      return {
        data: { subscription: { unsubscribe: mockUnsubscribe } },
      } as any
    })

    const { unmount } = render(<AuthPage />)

    await waitFor(() => {
      expect(screen.getByTestId('authentication-component')).toBeInTheDocument()
    })

    // Unmount component
    unmount()

    // Try to trigger auth change after unmount - should not cause error
    expect(() => {
      const mockSession = testSession().build()
      authChangeCallback('SIGNED_IN', mockSession)
    }).not.toThrow()
  })

  it('should render with correct layout structure', async () => {
    vi.mocked(authService.getSession).mockResolvedValue({
      session: null,
      error: null,
    })

    const { container } = render(<AuthPage />)

    await waitFor(() => {
      expect(screen.getByTestId('authentication-component')).toBeInTheDocument()
    })

    // Check for branding
    expect(screen.getByText('nomad automations')).toBeInTheDocument()

    // Check for Paper wrapper (elevated surface)
    const paper = container.querySelector('.MuiPaper-root')
    expect(paper).toBeInTheDocument()
  })
})
