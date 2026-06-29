import { Box, styled, Typography, Button } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { useNavigate } from 'react-router-dom'

const Component = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '40px',
  minHeight: 'calc(100vh - 54px)',
  [theme.breakpoints.down('sm')]: {
    padding: '20px',
  },
}))

const SuccessIcon = styled(CheckCircleIcon)(({ theme }) => ({
  color: '#388E3C',
  fontSize: '80px',
  marginBottom: '24px',
  [theme.breakpoints.down('sm')]: {
    fontSize: '60px',
  },
}))

const Title = styled(Typography)(({ theme }) => ({
  fontSize: '28px',
  fontWeight: 600,
  color: '#212121',
  marginBottom: '12px',
  [theme.breakpoints.down('sm')]: {
    fontSize: '22px',
  },
}))

const Subtitle = styled(Typography)(({ theme }) => ({
  fontSize: '16px',
  color: '#878787',
  marginBottom: '32px',
  textAlign: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '14px',
  },
}))

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#2874F0',
  color: '#fff',
  fontWeight: 600,
  padding: '12px 40px',
  [theme.breakpoints.down('sm')]: {
    padding: '10px 30px',
  },
}))

function PaymentSuccess() {
  const navigate = useNavigate()

  const handleContinueShopping = () => {
    navigate('/')
  }

  return (
    <Component>
      <SuccessIcon />
      <Title>Order Placed Successfully!</Title>
      <Subtitle>
        Your order has been confirmed. Thank you for shopping with us.
      </Subtitle>
      <StyledButton variant="contained" onClick={handleContinueShopping}>
        Continue Shopping
      </StyledButton>
    </Component>
  )
}

export default PaymentSuccess
