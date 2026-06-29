import { Box, styled, Typography, Button, Grid, Divider } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import SettingsIcon from '@mui/icons-material/Settings'
import LogoutIcon from '@mui/icons-material/Logout'

const Component = styled(Box)(({ theme }) => ({
  padding: '30px 135px',
  [theme.breakpoints.down('sm')]: {
    padding: '15px',
  },
}))

const ProfileCard = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: '30px',
  borderRadius: '8px',
  [theme.breakpoints.down('sm')]: {
    padding: '20px',
  },
}))

const AvatarContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  marginBottom: '30px',
})

const Avatar = styled(AccountCircleIcon)(({ theme }) => ({
  fontSize: '80px',
  color: '#2874F0',
  [theme.breakpoints.down('sm')]: {
    fontSize: '60px',
  },
}))

const UserInfo = styled(Box)({
  flex: 1,
})

const UserName = styled(Typography)(({ theme }) => ({
  fontSize: '24px',
  fontWeight: 600,
  color: '#212121',
  [theme.breakpoints.down('sm')]: {
    fontSize: '20px',
  },
}))

const UserEmail = styled(Typography)({
  fontSize: '14px',
  color: '#878787',
  marginTop: '4px',
})

const MenuItem = styled(Button)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  width: '100%',
  padding: '16px 20px',
  justifyContent: 'flex-start',
  backgroundColor: '#fff',
  marginBottom: '8px',
  borderRadius: '4px',
  '&:hover': {
    backgroundColor: '#f5f5f5',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '14px 16px',
  },
}))

const MenuIcon = styled('span')({
  fontSize: '20px',
})

const MenuText = styled(Typography)({
  fontSize: '16px',
  fontWeight: 500,
  color: '#212121',
})

function Profile() {
  const navigate = useNavigate()

  const menuItems = [
    { icon: <ShoppingBagIcon />, label: 'My Orders', path: '/orders' },
    { icon: <SettingsIcon />, label: 'Account Settings', path: '#' },
  ]

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <Component>
      <Grid container spacing={3}>
        <Grid item lg={4} md={4} sm={12} xs={12}>
          <ProfileCard>
            <AvatarContainer>
              <Avatar />
              <UserInfo>
                <UserName>Test User</UserName>
                <UserEmail>test@example.com</UserEmail>
              </UserInfo>
            </AvatarContainer>
            <Divider />
            {menuItems.map((item, index) => (
              <MenuItem
                key={index}
                onClick={() => item.path !== '#' && navigate(item.path)}
              >
                <MenuIcon>{item.icon}</MenuIcon>
                <MenuText>{item.label}</MenuText>
              </MenuItem>
            ))}
            <Divider sx={{ marginTop: '8px' }} />
            <MenuItem onClick={handleLogout}>
              <MenuIcon><LogoutIcon /></MenuIcon>
              <MenuText>Logout</MenuText>
            </MenuItem>
          </ProfileCard>
        </Grid>
        <Grid item lg={8} md={8} sm={12} xs={12}>
          <ProfileCard>
            <Typography variant="h6" sx={{ fontWeight: 600, marginBottom: '20px' }}>
              Account Information
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ color: '#878787' }}>Name</Typography>
                <Typography sx={{ fontWeight: 500 }}>Test User</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ color: '#878787' }}>Email</Typography>
                <Typography sx={{ fontWeight: 500 }}>test@example.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ color: '#878787' }}>Phone</Typography>
                <Typography sx={{ fontWeight: 500 }}>9999999999</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ color: '#878787' }}>Member Since</Typography>
                <Typography sx={{ fontWeight: 500 }}>June 2026</Typography>
              </Box>
            </Box>
          </ProfileCard>
        </Grid>
      </Grid>
    </Component>
  )
}

export default Profile
