import { Box, styled, Typography } from '@mui/material'

const Component = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '100px 20px',
  backgroundColor: '#fff',
})

function NotFound() {
  return (
    <Component>
      <Typography variant="h4" sx={{ fontWeight: 600 }}>
        404 - Page Not Found
      </Typography>
      <Typography variant="body1" sx={{ color: '#878787', marginTop: '16px' }}>
        The page you are looking for does not exist.
      </Typography>
    </Component>
  )
}

export default NotFound
