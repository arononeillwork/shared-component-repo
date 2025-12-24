'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  Link,
  Alert,
} from '@mui/material'
import { authService } from '../server/authService'
import { signInSchema, type SignInFormData } from '../models/authModel'
import { useAuthForm } from './useAuthForm'
import { AuthTextField, GoogleAuthButton } from './AuthFormComponents'
import {
  PrimaryButton,
  FieldLabel,
} from '@common-lib/components/Form/Fields'

type SignInProps = {
  onToggleSignUp: () => void
}

export default function SignIn({ onToggleSignUp }: SignInProps) {
  const { loading, error, setError, handleGoogleAuth, withLoading } =
    useAuthForm()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  async function onSubmit(data: SignInFormData): Promise<void> {
    await withLoading(async () => {
      const { error } = await authService.signIn(
        data.email,
        data.password,
      )
      if (error) {
        setError(error.message)
      }
    })
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{ mb: 4, fontWeight: 600, color: 'text.primary' }}
      >
        Sign in to your account
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ mb: 2.5 }}>
          <FieldLabel>Email</FieldLabel>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <AuthTextField
                {...field}
                fullWidth
                type="email"
                disabled={loading}
                error={!!errors.email}
                helperText={errors.email?.message}
                placeholder="user@example.com"
              />
            )}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 1,
            }}
          >
            <FieldLabel>Password</FieldLabel>
            <Link
              href="#"
              underline="none"
              sx={{ fontSize: '0.875rem', color: '#6366f1' }}
            >
              Forgot your password?
            </Link>
          </Box>
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <AuthTextField
                {...field}
                fullWidth
                type="password"
                disabled={loading}
                error={!!errors.password}
                helperText={errors.password?.message}
              />
            )}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Controller
            name="rememberMe"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    {...field}
                    checked={field.value}
                    disabled={loading}
                    sx={{
                      color: '#6366f1',
                      '&.Mui-checked': { color: '#6366f1' },
                    }}
                  />
                }
                label={
                  <Typography variant="body2">
                    Remember me on this device
                  </Typography>
                }
              />
            )}
          />
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <PrimaryButton type="submit" fullWidth disabled={loading}>
          {loading ? 'Loading...' : 'Sign in'}
        </PrimaryButton>
      </form>

      <GoogleAuthButton
        onClick={handleGoogleAuth}
        disabled={loading}
        label="Sign in with Google"
      />

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary" component="span">
          New to Nomad Automations?{' '}
        </Typography>
        <Link
          component="button"
          type="button"
          onClick={onToggleSignUp}
          underline="none"
          sx={{
            fontSize: '0.875rem',
            color: '#6366f1',
            fontWeight: 500,
            cursor: 'pointer',
            verticalAlign: 'baseline',
          }}
        >
          Sign Up
        </Link>
      </Box>
    </Box>
  )
}
