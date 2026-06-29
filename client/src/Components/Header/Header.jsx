import { useState } from 'react'
import { Box, styled, TextField, IconButton, Badge } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import LoginDialogComponent from '../Login/LoginDialog.jsx'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const HeaderContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '8px 24px',
  backgroundColor: '#2874F0',
  color: '#fff',
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 100,
  height: '54px',
  [theme.breakpoints.down('sm')]: {
    padding: '8px 12px',
  },
}))

const Logo = styled('div')({
  fontSize: '20px',
  fontWeight: 700,
  cursor: 'pointer',
})

const SearchContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  maxWidth: '500px',
  margin: '0 24px',
  [theme.breakpoints.down('sm')]: {
    display: 'none',
  },
}))

const SearchInput = styled(TextField)(({ theme }) => ({
  backgroundColor: '#fff',
  borderRadius: '2px',
  '& .MuiOutlinedInput-root': {
    borderRadius: '2px',
    '& fieldset': {
      border: 'none',
    },
  },
  '& .MuiInputBase-input': {
    padding: '8px 12px',
  },
}))

const ActionButtons = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '24px',
})

const LoginButton = styled('div')({
  fontWeight: 600,
  cursor: 'pointer',
})

const CartButton = styled(IconButton)({
  color: '#fff',
})

const ProfileButton = styled(IconButton)({
  color: '#fff',
})

function Header() {
  const [openLogin, setOpenLogin] = useState(false)
  const { cartItems } = useSelector((state) => state.cart)
  const navigate = useNavigate()

  const handleCartClick = () => {
    navigate('/cart')
  }

  const handleProfileClick = () => {
    navigate('/profile')
  }

  return (
    <HeaderContainer>
      <Logo onClick={() => navigate('/')}>ECommerce</Logo>
      <SearchContainer>
        <SearchInput
          placeholder="Search for products, brands and more"
          fullWidth
          InputProps={{
            endAdornment: (
              <IconButton>
                <SearchIcon sx={{ color: '#2874F0' }} />
              </IconButton>
            ),
          }}
        />
      </SearchContainer>
      <ActionButtons>
        <LoginButton onClick={() => setOpenLogin(true)}>Login</LoginButton>
        <ProfileButton onClick={handleProfileClick}>
          <AccountCircleIcon />
        </ProfileButton>
        <CartButton onClick={handleCartClick}>
          <Badge badgeContent={cartItems.length} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </CartButton>
      </ActionButtons>
      <LoginDialogComponent open={openLogin} onClose={() => setOpenLogin(false)} />
    </HeaderContainer>
  )
}

export default Header
