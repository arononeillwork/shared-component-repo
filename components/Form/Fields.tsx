import { Button, Typography, type ButtonProps } from '@mui/material'

export function PrimaryButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      variant="contained"
      sx={{
        bgcolor: '#6366f1',
        py: 1.5,
        textTransform: 'none',
        fontWeight: 500,
        '&:hover': { bgcolor: '#4f46e5' },
        '&.Mui-disabled': { bgcolor: '#c7d2fe' },
        ...props.sx,
      }}
    />
  )
}

type FieldLabelProps = {
  children: string
  required?: boolean
}

export function FieldLabel({ children, required }: FieldLabelProps) {
  return (
    <Typography
      variant="body2"
      sx={{ mb: 1, fontWeight: 500, color: 'text.primary' }}
    >
      {children}
      {required && <span style={{ color: '#ef4444' }}> *</span>}
    </Typography>
  )
}
