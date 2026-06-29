import { Box, styled, Typography, TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import { useState } from 'react'
import { authApi } from '../../services/api.js'

const LoginDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: '8px',
    padding: '16px',
    [theme.breakpoints.down('sm')]: {
      margin: '16px',
    },
  },
}))

const TabContainer = styled(Box)({
  display: 'flex',
  borderBottom: '1px solid #f0f0f0',
})

const Tab = styled(Typography)(({ selected, theme }) => ({
  flex: 1,
  textAlign: 'center',
  padding: '12px',
  fontWeight: 600,
  cursor: 'pointer',
  color: selected ? '#2874F0' : '#878787',
  borderBottom: selected ? '2px solid #2874F0' : 'none',
}))

const StyledButton = styled(Button)({
  backgroundColor: '#FB641B',
  color: '#fff',
  width: '100%',
  height: '48px',
  fontWeight: 600,
  '&:hover': {
    backgroundColor: '#E85813',
  },
})

const SignupButton = styled(Button)({
  backgroundColor: '#2874F0',
  color: '#fff',
  width: '100%',
  height: '48px',
  fontWeight: 600,
  '&:hover': {
    backgroundColor: '#1E60B8',
  },
})

function LoginDialogComponent({ open, onClose }) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    firstname: '',
    lastname: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleLogin = async () => {
    try {
      await authApi.login({ username: formData.username, password: formData.password })
      onClose()
    } catch (error) {
      console.log('Login failed:', error)
    }
  }

  const handleSignup = async () => {
    try {
      await authApi.signup(formData)
      onClose()
    } catch (error) {
      console.log('Signup failed:', error)
    }
  }

  return (
    <LoginDialog open={open} onClose={onClose}>
      <DialogContent sx={{ padding: 0 }}>
        <TabContainer>
          <Tab selected={isLogin} onClick={() => setIsLogin(true)}>
            LOGIN
          </Tab>
          <Tab selected={!isLogin} onClick={() => setIsLogin(false)}>
            SIGNUP
          </Tab>
        </TabContainer>
        <Box sx={{ padding: '24px' }}>
          {isLogin ? (
            <>
              <TextField
                label="Username"
                fullWidth
                margin="normal"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
              <TextField
                label="Password"
                fullWidth
                margin="normal"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              <StyledButton variant="contained" onClick={handleLogin} sx={{ marginTop: '16px' }}>
                Login
              </StyledButton>
            </>
          ) : (
            <>
              <TextField
                label="First Name"
                fullWidth
                margin="normal"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
              />
              <TextField
                label="Last Name"
                fullWidth
                margin="normal"
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
              />
              <TextField
                label="Email"
                fullWidth
                margin="normal"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <TextField
                label="Username"
                fullWidth
                margin="normal"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
              <TextField
                label="Password"
                fullWidth
                margin="normal"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              <SignupButton variant="contained" onClick={handleSignup} sx={{ marginTop: '16px' }}>
                Signup
              </SignupButton>
            </>
          )}
        </Box>
      </DialogContent>
    </LoginDialog>
  )
}

export default LoginDialogComponent
