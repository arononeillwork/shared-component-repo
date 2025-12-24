'use client'

import { Snackbar, Alert, AlertTitle, IconButton } from '@mui/material'
import { Close as CloseIcon } from '@mui/icons-material'

type AlertSnackbarProps = {
  open: boolean
  onClose: () => void
  severity: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  autoHideDuration?: number
}

export default function AlertSnackbar({
  open,
  onClose,
  severity,
  title,
  message,
  autoHideDuration = 6000,
}: AlertSnackbarProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        severity={severity}
        onClose={onClose}
        action={
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={onClose}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
        sx={{
          width: '100%',
          minWidth: 300,
          boxShadow: 3,
        }}
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {message}
      </Alert>
    </Snackbar>
  )
}
