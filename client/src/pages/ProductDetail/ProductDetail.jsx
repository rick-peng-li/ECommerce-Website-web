import { Box, styled, Typography, Button, Grid } from '@mui/material'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { getProductById } from '../../store/slices/productSlice.js'
import { addToCart } from '../../store/slices/cartSlice.js'

const Component = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: '24px',
  [theme.breakpoints.down('sm')]: {
    padding: '12px',
  },
}))

const ImageContainer = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
})

const ProductImage = styled('img')({
  maxWidth: '400px',
  maxHeight: '400px',
  objectFit: 'contain',
})

const DetailContainer = styled(Box)({
  padding: '0 24px',
})

const PriceContainer = styled(Box)({
  display: 'flex',
  alignItems: 'baseline',
  gap: '12px',
  marginTop: '16px',
})

const DiscountBadge = styled(Typography)({
  backgroundColor: '#388E3C',
  color: '#fff',
  padding: '4px 8px',
  fontSize: '12px',
  fontWeight: 600,
})

const Description = styled(Typography)({
  marginTop: '20px',
  fontSize: '14px',
  lineHeight: '1.6',
  color: '#555',
})

const ActionButtons = styled(Box)({
  display: 'flex',
  gap: '12px',
  marginTop: '24px',
})

const BuyButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#FF9F0A',
  color: '#fff',
  '&:hover': {
    backgroundColor: '#F09000',
  },
  height: '48px',
  padding: '0 40px',
  fontWeight: 600,
  [theme.breakpoints.down('sm')]: {
    padding: '0 20px',
  },
}))

const CartButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#FB641B',
  color: '#fff',
  '&:hover': {
    backgroundColor: '#E85813',
  },
  height: '48px',
  padding: '0 40px',
  fontWeight: 600,
  [theme.breakpoints.down('sm')]: {
    padding: '0 20px',
  },
}))

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { selectedProduct, loading } = useSelector((state) => state.product)

  useEffect(() => {
    dispatch(getProductById(id))
  }, [dispatch, id])

  const handleAddToCart = () => {
    dispatch(addToCart({ id: selectedProduct.id, quantity: 1 }))
  }

  const handleBuyNow = () => {
    dispatch(addToCart({ id: selectedProduct.id, quantity: 1 }))
    navigate('/checkout')
  }

  if (loading) {
    return <div>Loading...</div>
  }

  if (!selectedProduct) {
    return <div>Product not found</div>
  }

  const { title, price, description, detailUrl, discount, tagline } = selectedProduct

  return (
    <Component>
      <Grid container spacing={4}>
        <Grid item lg={6} md={6} sm={12} xs={12}>
          <ImageContainer>
            <ProductImage src={detailUrl} alt={title.longTitle} />
          </ImageContainer>
        </Grid>
        <Grid item lg={6} md={6} sm={12} xs={12}>
          <DetailContainer>
            <Typography variant="h4" sx={{ fontWeight: 400 }}>
              {title.longTitle}
            </Typography>
            <Typography variant="body2" sx={{ color: '#878787', marginTop: '8px' }}>
              {tagline}
            </Typography>
            <PriceContainer>
              <Typography variant="h3" sx={{ fontWeight: 600, color: '#2874F0' }}>
                ₹{price.cost}
              </Typography>
              <Typography variant="body1" sx={{ color: '#878787', textDecoration: 'line-through' }}>
                ₹{price.mrp}
              </Typography>
              <DiscountBadge>{price.discount} off</DiscountBadge>
            </PriceContainer>
            <Typography variant="body2" sx={{ color: '#388E3C', fontWeight: 500, marginTop: '8px' }}>
              {discount}
            </Typography>
            <Description>{description}</Description>
            <ActionButtons>
              <CartButton variant="contained" onClick={handleAddToCart}>
                Add to Cart
              </CartButton>
              <BuyButton variant="contained" onClick={handleBuyNow}>
                Buy Now
              </BuyButton>
            </ActionButtons>
          </DetailContainer>
        </Grid>
      </Grid>
    </Component>
  )
}

export default ProductDetail
