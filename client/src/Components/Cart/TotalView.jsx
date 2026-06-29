import { Box, styled, Typography } from '@mui/material'

const Component = styled(Box)({
  backgroundColor: '#fff',
  padding: '16px',
  position: 'sticky',
  top: '70px',
})

const Row = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '8px 0',
})

const TotalRow = styled(Row)({
  fontWeight: 600,
  fontSize: '18px',
  paddingTop: '16px',
  borderTop: '1px dashed #e0e0e0',
  marginTop: '16px',
})

const DiscountText = styled(Typography)({
  color: '#388E3C',
  fontSize: '14px',
})

function TotalView({ cartItems }) {
  const totalMRP = cartItems.reduce((sum, item) => sum + item.price.mrp * item.quantity, 0)
  const totalCost = cartItems.reduce((sum, item) => sum + item.price.cost * item.quantity, 0)
  const totalDiscount = totalMRP - totalCost

  return (
    <Component>
      <Typography variant="h6" sx={{ fontWeight: 600, marginBottom: '16px' }}>
        PRICE DETAILS
      </Typography>
      <Row>
        <Typography variant="body1">Price ({cartItems.length} items)</Typography>
        <Typography variant="body1">₹{totalMRP}</Typography>
      </Row>
      <Row>
        <Typography variant="body1">Discount</Typography>
        <DiscountText>-₹{totalDiscount}</DiscountText>
      </Row>
      <Row>
        <Typography variant="body1">Delivery Charges</Typography>
        <DiscountText>Free</DiscountText>
      </Row>
      <TotalRow>
        <Typography>Total Amount</Typography>
        <Typography sx={{ color: '#2874F0' }}>₹{totalCost}</Typography>
      </TotalRow>
      <DiscountText sx={{ marginTop: '8px' }}>
        You will save ₹{totalDiscount} on this order
      </DiscountText>
    </Component>
  )
}

export default TotalView
