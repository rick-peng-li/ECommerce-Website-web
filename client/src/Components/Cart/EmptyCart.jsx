import { Box, styled, Typography, Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const Component = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '60px 20px',
  backgroundColor: '#fff',
})

const EmptyImage = styled('img')({
  width: '200px',
  height: '200px',
  objectFit: 'contain',
  opacity: 0.5,
})

const ActionButton = styled(Button)({
  marginTop: '24px',
  backgroundColor: '#FB641B',
  color: '#fff',
  '&:hover': {
    backgroundColor: '#E85813',
  },
  fontWeight: 600,
})

function EmptyCart() {
  const navigate = useNavigate()

  return (
    <Component>
      <EmptyImage
        src="https://rukminim1.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90"
        alt="Empty Cart"
      />
      <Typography variant="h6" sx={{ marginTop: '16px', fontWeight: 500 }}>
        Your cart is empty
      </Typography>
      <Typography variant="body2" sx={{ color: '#878787', marginTop: '8px' }}>
        Add items to get started
      </Typography>
      <ActionButton variant="contained" onClick={() => navigate('/')}>
        Shop Now
      </ActionButton>
    </Component>
  )
}

export default EmptyCart
