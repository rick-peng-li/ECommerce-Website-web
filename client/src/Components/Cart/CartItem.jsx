import { Box, styled, Typography, IconButton, Button, Checkbox } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'

const Component = styled(Box)({
  padding: '20px',
  backgroundColor: '#fff',
  marginBottom: '10px',
  display: 'flex',
  gap: '16px',
})

const ProductImage = styled('img')({
  width: '150px',
  height: '150px',
  objectFit: 'contain',
})

const Details = styled(Box)({
  flex: 1,
})

const PriceContainer = styled(Box)({
  display: 'flex',
  alignItems: 'baseline',
  gap: '8px',
  marginTop: '8px',
})

const QuantityContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginTop: '16px',
})

const QuantityButton = styled(Button)({
  minWidth: '36px',
  height: '36px',
})

const Quantity = styled(Typography)({
  minWidth: '30px',
  textAlign: 'center',
  fontWeight: 600,
})

function CartItem({ item, removeItemFromCart, updateQuantity, isSelected, toggleSelect }) {
  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity({ id: item.id, quantity: item.quantity - 1 })
    }
  }

  const handleIncrease = () => {
    updateQuantity({ id: item.id, quantity: item.quantity + 1 })
  }

  return (
    <Component>
      <Checkbox 
        checked={isSelected} 
        onChange={() => toggleSelect(item.id)}
        sx={{ alignSelf: 'center' }}
      />
      <ProductImage src={item.url} alt={item.title.longTitle} />
      <Details>
        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          {item.title.longTitle}
        </Typography>
        <PriceContainer>
          <Typography variant="h6" sx={{ fontWeight: 600, color: '#2874F0' }}>
            ₹{item.price.cost}
          </Typography>
          <Typography variant="body2" sx={{ color: '#878787', textDecoration: 'line-through' }}>
            ₹{item.price.mrp}
          </Typography>
        </PriceContainer>
        <QuantityContainer>
          <QuantityButton variant="outlined" onClick={handleDecrease}>-</QuantityButton>
          <Quantity>{item.quantity}</Quantity>
          <QuantityButton variant="outlined" onClick={handleIncrease}>+</QuantityButton>
        </QuantityContainer>
      </Details>
      <IconButton onClick={() => removeItemFromCart(item.id)}>
        <DeleteIcon sx={{ color: '#878787' }} />
      </IconButton>
    </Component>
  )
}

export default CartItem
