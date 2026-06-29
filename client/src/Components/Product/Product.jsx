import { Box, styled, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const Component = styled(Box)(({ theme }) => ({
  padding: '12px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor: 'pointer',
  '&:hover': {
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '8px',
  },
}))

const ProductImage = styled('img')({
  width: '150px',
  height: '150px',
  objectFit: 'contain',
})

const ProductTitle = styled(Typography)({
  fontSize: '14px',
  fontWeight: 500,
  marginTop: '8px',
  textAlign: 'center',
  height: '40px',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
})

const ProductPrice = styled(Typography)({
  fontSize: '16px',
  fontWeight: 600,
  color: '#2874F0',
  marginTop: '4px',
})

const ProductDiscount = styled(Typography)({
  fontSize: '12px',
  color: '#388E3C',
  marginTop: '2px',
})

function Product({ product }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/product/${product.id}`)
  }

  return (
    <Component onClick={handleClick}>
      <ProductImage src={product.url} alt={product.title.shortTitle} />
      <ProductTitle>{product.title.longTitle}</ProductTitle>
      <ProductPrice>₹{product.price.cost}</ProductPrice>
      <ProductDiscount>{product.price.discount} off</ProductDiscount>
    </Component>
  )
}

export default Product
