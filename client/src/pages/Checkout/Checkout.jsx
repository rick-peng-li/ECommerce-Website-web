import { Box, styled, Typography, Button, Grid, Checkbox, Divider, TextField } from '@mui/material'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { paymentApi, orderApi } from '../../services/api.js'
import { clearCart } from '../../store/slices/cartSlice.js'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import StoreIcon from '@mui/icons-material/Store'
import CreditCardIcon from '@mui/icons-material/CreditCard'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'

const Component = styled(Box)(({ theme }) => ({
  padding: '30px 135px',
  backgroundColor: '#F2F2F2',
  minHeight: 'calc(100vh - 54px)',
  [theme.breakpoints.down('sm')]: {
    padding: '15px',
  },
}))

const BackButton = styled(Button)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: '#2874F0',
  fontWeight: 500,
  marginBottom: '20px',
})

const Card = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: '24px',
  marginBottom: '16px',
  borderRadius: '8px',
  [theme.breakpoints.down('sm')]: {
    padding: '16px',
  },
}))

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: '18px',
  fontWeight: 600,
  color: '#212121',
  marginBottom: '20px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  [theme.breakpoints.down('sm')]: {
    fontSize: '16px',
  },
}))

const AddressCard = styled(Box)({
  padding: '20px',
  border: '2px solid #2874F0',
  borderRadius: '8px',
  backgroundColor: '#F8FBFF',
})

const AddressTitle = styled(Typography)({
  fontSize: '14px',
  fontWeight: 600,
  color: '#212121',
  marginBottom: '8px',
})

const AddressText = styled(Typography)({
  fontSize: '14px',
  color: '#555',
  lineHeight: '1.6',
})

const ProductRow = styled(Box)({
  display: 'flex',
  gap: '16px',
  padding: '16px 0',
  borderBottom: '1px solid #f0f0f0',
  '&:last-child': {
    borderBottom: 'none',
  },
})

const ProductImage = styled('img')({
  width: '120px',
  height: '120px',
  objectFit: 'contain',
})

const ProductInfo = styled(Box)({
  flex: 1,
})

const ProductTitle = styled(Typography)({
  fontSize: '14px',
  fontWeight: 500,
  color: '#212121',
  marginBottom: '8px',
})

const ProductPrice = styled(Typography)({
  fontSize: '16px',
  fontWeight: 600,
  color: '#2874F0',
})

const PriceRow = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '8px 0',
})

const PriceLabel = styled(Typography)({
  fontSize: '14px',
  color: '#878787',
})

const PriceValue = styled(Typography)({
  fontSize: '14px',
  fontWeight: 500,
})

const TotalAmount = styled(Typography)({
  fontSize: '18px',
  fontWeight: 700,
  color: '#212121',
  paddingTop: '16px',
  borderTop: '1px dashed #f0f0f0',
})

const PlaceOrderButton = styled(Button)(({ theme }) => ({
  width: '100%',
  backgroundColor: '#FB641B',
  color: '#fff',
  fontWeight: 600,
  padding: '16px',
  fontSize: '16px',
  '&:hover': {
    backgroundColor: '#E85813',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '14px',
  },
}))

function Checkout() {
  const { cartItems, selectedItems } = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const itemsToCheckout = selectedItems.length > 0 
    ? cartItems.filter(item => selectedItems.includes(item.id))
    : cartItems

  const totalAmount = itemsToCheckout.reduce((sum, item) => {
    return sum + (item.price.cost * (item.quantity || 1))
  }, 0)

  const handlePlaceOrder = async () => {
    try {
      await paymentApi.payUsingPaytm({ amount: totalAmount, email: 'test@example.com' })

      const orderItems = itemsToCheckout.map(item => ({
        productId: item.id,
        title: item.title,
        price: item.price,
        url: item.url,
        quantity: item.quantity || 1,
      }))

      await orderApi.create({
        username: 'testuser',
        items: orderItems,
        totalAmount,
      })

      dispatch(clearCart())
      navigate('/payment-success')
    } catch (error) {
      console.error('Order error:', error)
    }
  }

  if (itemsToCheckout.length === 0) {
    return (
      <Component>
        <BackButton onClick={() => navigate('/cart')}>
          <ArrowBackIcon /> Back to Cart
        </BackButton>
        <Card>
          <Typography sx={{ textAlign: 'center', padding: '40px', color: '#878787' }}>
            No items selected for checkout
          </Typography>
        </Card>
      </Component>
    )
  }

  return (
    <Component>
      <BackButton onClick={() => navigate('/cart')}>
        <ArrowBackIcon /> Back to Cart
      </BackButton>

      <Grid container spacing={3}>
        <Grid item lg={8} md={8} sm={12} xs={12}>
          <Card>
            <SectionTitle>
              <LocalShippingIcon sx={{ color: '#2874F0' }} /> Shipping Address
            </SectionTitle>
            <AddressCard>
              <AddressTitle>Test User</AddressTitle>
              <AddressText>
                123 Test Street<br />
                Test City, Test State - 123456<br />
                Phone: 9999999999
              </AddressText>
            </AddressCard>
          </Card>

          <Card>
            <SectionTitle>
              <StoreIcon sx={{ color: '#2874F0' }} /> Order Items ({itemsToCheckout.length})
            </SectionTitle>
            {itemsToCheckout.map((item) => (
              <ProductRow key={item.id}>
                <ProductImage src={item.url} alt={item.title?.shortTitle} />
                <ProductInfo>
                  <ProductTitle>{item.title?.longTitle}</ProductTitle>
                  <ProductPrice>₹{item.price?.cost}</ProductPrice>
                  <Typography sx={{ fontSize: '14px', color: '#878787', marginTop: '4px' }}>
                    Quantity: {item.quantity || 1}
                  </Typography>
                </ProductInfo>
              </ProductRow>
            ))}
          </Card>

          <Card>
            <SectionTitle>
              <CreditCardIcon sx={{ color: '#2874F0' }} /> Payment Method
            </SectionTitle>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                <Checkbox checked />
                <Typography sx={{ fontSize: '14px' }}>Credit/Debit Card</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                <Checkbox />
                <Typography sx={{ fontSize: '14px' }}>Net Banking</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                <Checkbox />
                <Typography sx={{ fontSize: '14px' }}>UPI</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', border: '1px solid #f0f0f0', borderRadius: '4px' }}>
                <Checkbox />
                <Typography sx={{ fontSize: '14px' }}>Cash on Delivery</Typography>
              </Box>
            </Box>
          </Card>
        </Grid>

        <Grid item lg={4} md={4} sm={12} xs={12}>
          <Card>
            <Typography variant="h6" sx={{ fontWeight: 600, marginBottom: '20px' }}>
              Price Details
            </Typography>
            <PriceRow>
              <PriceLabel>Price ({itemsToCheckout.length} items)</PriceLabel>
              <PriceValue>₹{totalAmount}</PriceValue>
            </PriceRow>
            <PriceRow>
              <PriceLabel>Shipping</PriceLabel>
              <PriceValue sx={{ color: '#388E3C' }}>Free</PriceValue>
            </PriceRow>
            <PriceRow>
              <PriceLabel>Discount</PriceLabel>
              <PriceValue sx={{ color: '#388E3C' }}>₹0</PriceValue>
            </PriceRow>
            <Divider sx={{ my: 2 }} />
            <TotalAmount>Total: ₹{totalAmount}</TotalAmount>
          </Card>

          <Card>
            <PlaceOrderButton variant="contained" onClick={handlePlaceOrder}>
              Place Order
            </PlaceOrderButton>
          </Card>
        </Grid>
      </Grid>
    </Component>
  )
}

export default Checkout
