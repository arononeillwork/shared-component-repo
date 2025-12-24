'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Box,
  Typography,
  Link,
  Alert,
  Tooltip,
  Checkbox,
  FormControlLabel,
} from '@mui/material'
import { authService } from '../server/authService'
import { signUpSchema, type SignUpFormData } from '../models/authModel'
import { useAuthForm } from './useAuthForm'
import { AuthTextField, GoogleAuthButton } from './AuthFormComponents'
import {
  PrimaryButton,
  FieldLabel,
} from '@common-lib/components/Form/Fields'
import CustomIcon from '@common-lib/components/Icons/CustomIcon'

type SignUpProps = {
  onToggleSignIn: () => void
}

export default function SignUp({ onToggleSignIn }: SignUpProps) {
  const { loading, error, setError, handleGoogleAuth, withLoading } =
    useAuthForm()
  const [success, setSuccess] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      fullName: '',
      organization: '',
      newsletter: true,
    },
  })

  async function onSubmit(data: SignUpFormData): Promise<void> {
    setSuccess(false)
    await withLoading(async () => {
      const profileData = {
        email: data.email,
        fullName: data.fullName,
        organization: data.organization,
        password: data.password,
      }

      const { error } = await authService.signUp(profileData)

      if (error) {
        setError(error.message)
      } else {
        setSuccess(true)
      }
    })
  }

  if (success) {
    return (
      <Box sx={{ width: '100%' }}>
        <Typography
          variant="h5"
          component="h2"
          sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}
        >
          Check your email
        </Typography>
        <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
          We've sent you a confirmation link. Please check your email to verify
          your account.
        </Typography>
        <PrimaryButton fullWidth onClick={onToggleSignIn}>
          Back to Sign In
        </PrimaryButton>
      </Box>
    )
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{ mb: 4, fontWeight: 600, color: 'text.primary' }}
      >
        Create your account
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ mb: 2.5 }}>
          <FieldLabel>Full Name</FieldLabel>
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <AuthTextField
                {...field}
                fullWidth
                disabled={loading}
                error={!!errors.fullName}
                helperText={errors.fullName?.message}
                placeholder="John Doe"
              />
            )}
          />
        </Box>

        <Box sx={{ mb: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
            <FieldLabel>Organization</FieldLabel>
            <Tooltip
              title="An organization can have multiple brands. You'll add your brands after logging in."
              placement="right"
              arrow
            >
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  cursor: 'help',
                  color: '#6366f1',
                }}
              >
                <CustomIcon name="info" width={14} height={14} />
              </Box>
            </Tooltip>
          </Box>
          <Controller
            name="organization"
            control={control}
            render={({ field }) => (
              <AuthTextField
                {...field}
                fullWidth
                disabled={loading}
                error={!!errors.organization}
                helperText={errors.organization?.message}
                placeholder="Acme Corp"
              />
            )}
          />
        </Box>

        <Box sx={{ mb: 2.5 }}>
          <FieldLabel>Company email</FieldLabel>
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
                placeholder="john@example.com"
              />
            )}
          />
        </Box>

        <Box sx={{ mb: 2.5 }}>
          <FieldLabel>Password</FieldLabel>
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
          <FieldLabel>Confirm Password</FieldLabel>
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <AuthTextField
                {...field}
                fullWidth
                type="password"
                disabled={loading}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
              />
            )}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Controller
            name="newsletter"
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
                    Keep me up to date with newsletter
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
          {loading ? 'Creating account...' : 'Sign up'}
        </PrimaryButton>
      </form>

      <GoogleAuthButton
        onClick={handleGoogleAuth}
        disabled={loading}
        label="Sign up with Google"
      />

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary" component="span">
          Already have an account?{' '}
        </Typography>
        <Link
          component="button"
          type="button"
          onClick={onToggleSignIn}
          underline="none"
          sx={{
            fontSize: '0.875rem',
            color: '#6366f1',
            fontWeight: 500,
            cursor: 'pointer',
            verticalAlign: 'baseline',
          }}
        >
          Sign In
        </Link>
      </Box>
    </Box>
  )
}
