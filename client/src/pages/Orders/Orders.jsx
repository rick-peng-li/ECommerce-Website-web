import { Box, styled, Typography, Button, Grid } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { orderApi } from '../../services/api.js'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import ArrowRightIcon from '@mui/icons-material/ArrowRight'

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

const HeaderIcon = styled(ShoppingBagIcon)({
  color: '#2874F0',
  fontSize: '28px',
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

const OrderHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
})

const OrderId = styled(Typography)({
  fontSize: '16px',
  fontWeight: 600,
  color: '#212121',
})

const OrderDate = styled(Typography)({
  fontSize: '14px',
  color: '#878787',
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
}))

const OrderItems = styled(Box)({
  display: 'flex',
  gap: '16px',
  padding: '16px 0',
  borderTop: '1px solid #f0f0f0',
  borderBottom: '1px solid #f0f0f0',
})

const ProductImage = styled('img')({
  width: '100px',
  height: '100px',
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

const OrderFooter = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '16px',
})

const TotalAmount = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#212121',
})

const ViewDetailsButton = styled(Button)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  color: '#2874F0',
  fontWeight: 600,
})

const EmptyState = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '60px',
  backgroundColor: '#fff',
})

const EmptyIcon = styled(ShoppingBagIcon)({
  color: '#ccc',
  fontSize: '64px',
  marginBottom: '16px',
})

const EmptyText = styled(Typography)({
  fontSize: '16px',
  color: '#878787',
})

function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await orderApi.getByUser('testuser')
      setOrders(response.data.orders)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Component><Typography>Loading...</Typography></Component>
  }

  if (!orders.length) {
    return (
      <Component>
        <Header>
          <HeaderIcon />
          <Typography variant="h5" sx={{ fontWeight: 600 }}>My Orders</Typography>
        </Header>
        <EmptyState>
          <EmptyIcon />
          <EmptyText>No orders found</EmptyText>
        </EmptyState>
      </Component>
    )
  }

  return (
    <Component>
      <Header>
        <HeaderIcon />
        <Typography variant="h5" sx={{ fontWeight: 600 }}>My Orders</Typography>
      </Header>
      {orders.map((order) => (
        <OrderCard key={order.orderId}>
          <OrderHeader>
            <Box>
              <OrderId>Order #{order.orderId.slice(0, 8)}</OrderId>
              <OrderDate>{new Date(order.createdAt).toLocaleDateString()}</OrderDate>
            </Box>
            <StatusBadge status={order.status}>{order.status.toUpperCase()}</StatusBadge>
          </OrderHeader>
          <OrderItems>
            {order.items.slice(0, 1).map((item) => (
              <Box key={item.productId} style={{ display: 'flex', gap: '16px', width: '100%' }}>
                <ProductImage src={item.url} alt={item.title?.shortTitle} />
                <ProductInfo>
                  <ProductTitle>{item.title?.longTitle}</ProductTitle>
                  <ProductPrice>₹{item.price?.cost}</ProductPrice>
                  <Typography sx={{ fontSize: '14px', color: '#878787', marginTop: '4px' }}>
                    Quantity: {item.quantity}
                  </Typography>
                </ProductInfo>
              </Box>
            ))}
            {order.items.length > 1 && (
              <Typography sx={{ fontSize: '14px', color: '#878787', alignSelf: 'center' }}>
                +{order.items.length - 1} more items
              </Typography>
            )}
          </OrderItems>
          <OrderFooter>
            <TotalAmount>Total: ₹{order.totalAmount}</TotalAmount>
            <ViewDetailsButton onClick={() => navigate(`/orders/${order.orderId}`)}>
              View Details <ArrowRightIcon />
            </ViewDetailsButton>
          </OrderFooter>
        </OrderCard>
      ))}
    </Component>
  )
}

export default Orders
