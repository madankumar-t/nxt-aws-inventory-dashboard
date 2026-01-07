'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { getStoredSession, loginWithHostedUI } from '@/lib/auth'
import { Box, Container, Typography, Button, CircularProgress, Alert } from '@mui/material'
import { CloudQueue } from '@mui/icons-material'

export default function Home() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [redirecting, setRedirecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    // Wait for client-side hydration
    setMounted(true)

    // Check for existing session
    const session = getStoredSession()
    if (session && session.expiresAt > Date.now()) {
      // User is already authenticated, redirect to dashboard
      setLoading(true)
      router.push('/dashboard')
      return
    }

    // Cleanup timeout on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [router])

  const handleLogin = () => {
    try {
      setError(null)
      setRedirecting(true)
      // Small delay to show the redirecting message
      timeoutRef.current = setTimeout(() => {
        loginWithHostedUI()
      }, 300)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to initiate login'
      setError(errorMessage)
      setRedirecting(false)
    }
  }

  // Prevent hydration mismatch - don't render until mounted
  if (!mounted) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    )
  }

  // Show loading while checking session
  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    )
  }

  // Show branded loading screen while redirecting to Cognito
  if (redirecting) {
    return (
      <Container maxWidth="sm">
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          minHeight="100vh"
          gap={3}
        >
          <CloudQueue sx={{ fontSize: 80, color: 'primary.main' }} />
          <Typography variant="h3" component="h1" gutterBottom align="center">
            AWS Inventory Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 2 }}>
            Enterprise-grade AWS resource inventory and management
          </Typography>
          <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
            <CircularProgress size={40} />
            <Typography variant="body2" color="text.secondary" align="center">
              Redirecting to sign in...
            </Typography>
          </Box>
        </Box>
      </Container>
    )
  }

  // Show login page
  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
        gap={3}
      >
        <CloudQueue sx={{ fontSize: 80, color: 'primary.main' }} />
        <Typography variant="h3" component="h1" gutterBottom align="center">
          AWS Inventory Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 2 }}>
          Enterprise-grade AWS resource inventory and management
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 1 }}>
          Sign in with your corporate credentials to access your AWS resource inventory
        </Typography>
        {error && (
          <Alert severity="error" sx={{ width: '100%', maxWidth: 400 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}
        <Button
          variant="contained"
          size="large"
          onClick={handleLogin}
          disabled={redirecting}
          sx={{ mt: 2, minWidth: 200 }}
        >
          Sign In with SSO
        </Button>
      </Box>
    </Container>
  )
}

