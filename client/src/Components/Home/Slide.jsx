import { Box, styled, Typography } from '@mui/material'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import Product from '../Product/Product.jsx'

const Component = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  marginTop: '10px',
  padding: '16px',
  [theme.breakpoints.down('sm')]: {
    marginTop: '5px',
    padding: '10px',
  },
}))

const Header = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0 12px',
  marginBottom: '16px',
})

const SeeMore = styled(Typography)({
  fontSize: '14px',
  color: '#2874F0',
  fontWeight: 500,
  cursor: 'pointer',
})

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 6,
    slidesToSlide: 6,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 3,
    slidesToSlide: 3,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 2,
    slidesToSlide: 2,
  },
}

function Slide({ data, title, timer = false, multi = false }) {
  return (
    <Component>
      <Header>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        {!timer && <SeeMore>See More</SeeMore>}
      </Header>
      <Carousel
        responsive={responsive}
        showDots={false}
        infinite={false}
        removeArrowOnDeviceType={['tablet', 'mobile']}
        slidesToSlide={multi ? 3 : 1}
      >
        {data.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </Carousel>
    </Component>
  )
}

export default Slide
