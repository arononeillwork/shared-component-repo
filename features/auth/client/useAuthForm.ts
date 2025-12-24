import { useState } from 'react'
import { authService } from '../server/authService'

type UseAuthFormReturn = {
  loading: boolean
  error: string | null
  setError: (error: string | null) => void
  handleGoogleAuth: () => Promise<void>
  withLoading: <T>(fn: () => Promise<T>) => Promise<T>
}

export function useAuthForm(): UseAuthFormReturn {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleGoogleAuth(): Promise<void> {
    setLoading(true)
    setError(null)

    try {
      const { error } = await authService.signInWithGoogle()
      if (error) {
        setError(error.message)
      }
    } catch (err) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  async function withLoading<T>(fn: () => Promise<T>): Promise<T> {
    setLoading(true)
    setError(null)
    try {
      return await fn()
    } catch (err) {
      setError('An unexpected error occurred')
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    setError,
    handleGoogleAuth,
    withLoading,
  }
}
