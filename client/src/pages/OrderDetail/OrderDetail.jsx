import { Box, styled, Typography, Button, Grid, Divider } from '@mui/material'
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { orderApi } from '../../services/api.js'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import PackageIcon from '@mui/icons-material/Package'

const Component = styled(Box)(({ theme }) => ({
  padding: '30px 135px',
  [theme.breakpoints.down('sm')]: {
    padding: '15px',
  },
}))

const Header = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: '20px 24px',
  marginBottom: '20px',
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  [theme.breakpoints.down('sm')]: {
    padding: '15px',
  },
}))

const BackButton = styled(Button)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: '#2874F0',
  fontWeight: 600,
})

const OrderCard = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: '24px',
  marginBottom: '16px',
  borderRadius: '8px',
  [theme.breakpoints.down('sm')]: {
    padding: '16px',
  },
}))

const SectionTitle = styled(Typography)({
  fontSize: '16px',
  fontWeight: 600,
  color: '#212121',
  marginBottom: '16px',
})

const StatusBadge = styled(Typography)(({ status }) => ({
  fontSize: '14px',
  fontWeight: 600,
  padding: '4px 12px',
  borderRadius: '4px',
  backgroundColor: status === 'delivered' ? '#E8F5E9' : 
                  status === 'shipped' ? '#E3F2FD' : 
                  status === 'processing' ? '#FFF3E0' : '#FFEBEE',
  color: status === 'delivered' ? '#2E7D32' : 
         status === 'shipped' ? '#1565C0' : 
         status === 'processing' ? '#E65100' : '#C62828',
  display: 'inline-block',
  marginBottom: '16px',
}))

const InfoRow = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '12px 0',
})

const InfoLabel = styled(Typography)({
  fontSize: '14px',
  color: '#878787',
})

const InfoValue = styled(Typography)({
  fontSize: '14px',
  fontWeight: 500,
  color: '#212121',
})

const ProductCard = styled(Box)({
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

const Quantity = styled(Typography)({
  fontSize: '14px',
  color: '#878787',
  marginTop: '4px',
})

const PriceBreakdown = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '8px 0',
})

const TotalAmount = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#212121',
  paddingTop: '12px',
  borderTop: '1px dashed #f0f0f0',
})

const LoadingContainer = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '60px',
})

function OrderDetail() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchOrder()
  }, [id])

  const fetchOrder = async () => {
    try {
      const response = await orderApi.getById(id)
      setOrder(response.data.order)
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Component>
        <LoadingContainer>
          <Typography>Loading...</Typography>
        </LoadingContainer>
      </Component>
    )
  }

  if (!order) {
    return (
      <Component>
        <Typography>Order not found</Typography>
      </Component>
    )
  }

  return (
    <Component>
      <Header>
        <BackButton onClick={() => navigate('/orders')}>
          <ArrowBackIcon /> Back to Orders
        </BackButton>
      </Header>

      <OrderCard>
        <SectionTitle>Order Summary</SectionTitle>
        <StatusBadge status={order.status}>{order.status.toUpperCase()}</StatusBadge>
        <InfoRow>
          <InfoLabel>Order ID</InfoLabel>
          <InfoValue>{order.orderId}</InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>Order Date</InfoLabel>
          <InfoValue>{new Date(order.createdAt).toLocaleString()}</InfoValue>
        </InfoRow>
        <InfoRow>
          <InfoLabel>Payment Status</InfoLabel>
          <InfoValue style={{ color: order.paymentStatus === 'success' ? '#388E3C' : '#C62828' }}>
            {order.paymentStatus.toUpperCase()}
          </InfoValue>
        </InfoRow>
      </OrderCard>

      <OrderCard>
        <SectionTitle>Order Items</SectionTitle>
        {order.items.map((item) => (
          <ProductCard key={item.productId}>
            <ProductImage src={item.url} alt={item.title?.shortTitle} />
            <ProductInfo>
              <ProductTitle>{item.title?.longTitle}</ProductTitle>
              <ProductPrice>₹{item.price?.cost}</ProductPrice>
              <Quantity>Quantity: {item.quantity}</Quantity>
            </ProductInfo>
          </ProductCard>
        ))}
      </OrderCard>

      <OrderCard>
        <SectionTitle>Price Breakdown</SectionTitle>
        <PriceBreakdown>
          <Typography sx={{ fontSize: '14px', color: '#878787' }}>Subtotal</Typography>
          <Typography sx={{ fontSize: '14px' }}>₹{order.totalAmount}</Typography>
        </PriceBreakdown>
        <PriceBreakdown>
          <Typography sx={{ fontSize: '14px', color: '#878787' }}>Shipping</Typography>
          <Typography sx={{ fontSize: '14px' }}>₹0</Typography>
        </PriceBreakdown>
        <PriceBreakdown>
          <Typography sx={{ fontSize: '14px', color: '#878787' }}>Discount</Typography>
          <Typography sx={{ fontSize: '14px', color: '#388E3C' }}>₹0</Typography>
        </PriceBreakdown>
        <TotalAmount>Total: ₹{order.totalAmount}</TotalAmount>
      </OrderCard>

      <OrderCard>
        <SectionTitle>Shipping Address</SectionTitle>
        <Typography sx={{ fontSize: '14px', lineHeight: '1.6' }}>
          Test User<br />
          123 Test Street<br />
          Test City, Test State - 123456<br />
          Phone: 9999999999
        </Typography>
      </OrderCard>
    </Component>
  )
}

export default OrderDetail
