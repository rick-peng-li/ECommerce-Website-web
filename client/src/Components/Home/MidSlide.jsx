import { Box, styled, Typography } from '@mui/material'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'

const Component = styled(Box)(({ theme }) => ({
  marginTop: '10px',
  backgroundColor: '#fff',
  padding: '12px',
  [theme.breakpoints.down('sm')]: {
    marginTop: '5px',
    padding: '8px',
  },
}))

const SlideImage = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
})

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
}

const slides = [
  {
    id: 1,
    image: 'https://rukminim1.flixcart.com/flap/3376/560/image/d117a62eb5fbb8e1.jpg?q=50',
  },
  {
    id: 2,
    image: 'https://rukminim1.flixcart.com/flap/3376/560/image/57267a180af306fe.jpg?q=50',
  },
  {
    id: 3,
    image: 'https://rukminim1.flixcart.com/flap/3376/560/image/715672672f6bc62d.jpg?q=50',
  },
]

function MidSlide() {
  return (
    <Component>
      <Carousel
        responsive={responsive}
        showDots={false}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={3000}
        keyBoardControl={true}
        customTransition="transform 300ms ease-in-out"
        transitionDuration={300}
        containerClass="carousel-container"
        removeArrowOnDeviceType={['tablet', 'mobile']}
      >
        {slides.map((slide) => (
          <div key={slide.id}>
            <SlideImage src={slide.image} alt={`Slide ${slide.id}`} />
          </div>
        ))}
      </Carousel>
    </Component>
  )
}

export default MidSlide
