import { Box, styled } from '@mui/material'

const BannerContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '140px',
  backgroundColor: '#2874F0',
  padding: '0 20px',
  [theme.breakpoints.down('sm')]: {
    height: '80px',
  },
}))

const BannerImage = styled('img')({
  maxHeight: '100%',
  maxWidth: '100%',
  objectFit: 'contain',
})

function Banner() {
  return (
    <BannerContainer>
      <BannerImage
        src="https://rukminim1.flixcart.com/flap/1280/1280/image/29327f40e9c4d26b.png?q=50"
        alt="Banner"
      />
    </BannerContainer>
  )
}

export default Banner
