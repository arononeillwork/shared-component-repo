'use client'

import { useState } from 'react'
import { Box, Typography, Paper, CircularProgress } from '@mui/material'
import SignIn from './SignIn'
import SignUp from './SignUp'
import HomePage from '@/features/home/client/HomePage'
import { useAuth } from './AuthContext'

export default function AuthPage() {
  const { session, loading } = useAuth()
  const [isSignUp, setIsSignUp] = useState(false)

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (session) {
    return <HomePage />
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: { xs: 16, sm: 24 },
          left: { xs: 16, sm: 32 },
        }}
      >
        <Typography
          variant="h5"
          component="h1"
          sx={{ fontWeight: 700, color: 'text.primary' }}
        >
          nomad automations
        </Typography>
      </Box>

      <Box sx={{ maxWidth: 450, width: '100%', mx: 2 }}>
        <Paper
          elevation={8}
          sx={{
            p: { xs: 4, sm: 6 },
            borderRadius: 3,
          }}
        >
          {isSignUp ? (
            <SignUp onToggleSignIn={() => setIsSignUp(false)} />
          ) : (
            <SignIn onToggleSignUp={() => setIsSignUp(true)} />
          )}
        </Paper>
      </Box>
    </Box>
  )
}
