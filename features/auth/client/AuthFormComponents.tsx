import {
  TextField,
  Button,
  Divider,
  Typography,
  type TextFieldProps,
  type ButtonProps,
} from '@mui/material'
import CustomIcon from '../../../components/Icons/CustomIcon'

export function AuthTextField(props: TextFieldProps) {
  return (
    <TextField
      {...props}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          '&:hover fieldset': { borderColor: '#6366f1' },
          '&.Mui-focused fieldset': { borderColor: '#6366f1' },
        },
        ...props.sx,
      }}
    />
  )
}

// Secondary button (outlined style)
export function OutlinedButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      variant="outlined"
      sx={{
        py: 1.25,
        textTransform: 'none',
        borderColor: '#d1d5db',
        fontWeight: 500,
        '&:hover': { bgcolor: '#f9fafb', borderColor: '#d1d5db' },
        ...props.sx,
      }}
    />
  )
}

// Google sign-in/sign-up button with divider
type GoogleAuthButtonProps = {
  onClick: () => void
  disabled?: boolean
  label?: string
}

export function GoogleAuthButton({
  onClick,
  disabled,
  label = 'Sign in with Google',
}: GoogleAuthButtonProps) {
  return (
    <>
      <Divider sx={{ my: 3 }}>
        <Typography variant="body2" color="text.secondary">
          OR
        </Typography>
      </Divider>

      <OutlinedButton fullWidth onClick={onClick} disabled={disabled}>
        <CustomIcon name="google" width={20} height={20} className="mr-2" />
        {label}
      </OutlinedButton>
    </>
  )
}
