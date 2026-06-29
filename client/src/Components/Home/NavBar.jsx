import { Box, styled } from '@mui/material'

const Component = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: '12px 20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  overflowX: 'auto',
  gap: '16px',
  position: 'relative',
  zIndex: 1,
  [theme.breakpoints.down('sm')]: {
    padding: '8px 10px',
    gap: '8px',
  },
}))

const CategoryItem = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor: 'pointer',
  minWidth: '80px',
})

const CategoryImage = styled('img')({
  width: '64px',
  height: '64px',
  objectFit: 'contain',
})

const CategoryLabel = styled('span')({
  fontSize: '12px',
  fontWeight: 500,
  marginTop: '4px',
})

const categories = [
  { name: 'Mobiles', image: 'https://rukminim1.flixcart.com/flap/128/128/image/f15c02bfeb02d15d.png?q=100' },
  { name: 'Fashion', image: 'https://rukminim1.flixcart.com/flap/128/128/image/69c6589653afdb9a.png?q=100' },
  { name: 'Electronics', image: 'https://rukminim1.flixcart.com/flap/128/128/image/ab7e2b02a9093f48.png?q=100' },
  { name: 'Home', image: 'https://rukminim1.flixcart.com/flap/128/128/image/64786337a5c30806.png?q=100' },
  { name: 'Beauty', image: 'https://rukminim1.flixcart.com/flap/128/128/image/dff3f7adcf3a90c6.png?q=100' },
  { name: 'Books', image: 'https://rukminim1.flixcart.com/flap/128/128/image/17503bfb5d041067.png?q=100' },
]

function NavBar() {
  return (
    <Component>
      {categories.map((category, index) => (
        <CategoryItem key={index}>
          <CategoryImage src={category.image} alt={category.name} />
          <CategoryLabel>{category.name}</CategoryLabel>
        </CategoryItem>
      ))}
    </Component>
  )
}

export default NavBar
