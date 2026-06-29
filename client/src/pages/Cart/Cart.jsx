import { Box, styled, Typography, Button, Grid, Checkbox } from '@mui/material'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { removeFromCart, updateQuantity, toggleSelectItem, selectAllItems, deselectAllItems } from '../../store/slices/cartSlice.js'
import CartItem from '../../components/Cart/CartItem.jsx'
import TotalView from '../../components/Cart/TotalView.jsx'
import EmptyCart from '../../components/Cart/EmptyCart.jsx'

const Component = styled(Box)(({ theme }) => ({
  padding: '30px 135px',
  [theme.breakpoints.down('sm')]: {
    padding: '15px 0',
  },
}))

const LeftComponent = styled(Grid)(({ theme }) => ({
  paddingRight: '15px',
  [theme.breakpoints.down('sm')]: {
    paddingRight: '0',
    marginBottom: '15px',
  },
}))

const Header = styled(Box)({
  padding: '15px 24px',
  backgroundColor: '#fff',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
})

const BottomWrapper = styled(Box)({
  padding: '16px 22px',
  backgroundColor: '#fff',
  boxShadow: '0 -2px 10px 0 rgba(0,0,0,0.1)',
  borderTop: '1px solid #f0f0f0',
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
})

const CheckoutButton = styled(Button)({
  backgroundColor: '#FB641B',
  color: '#fff',
  borderRadius: '2px',
  padding: '12px 32px',
  fontWeight: 600,
})

const DeleteSelectedButton = styled(Button)({
  color: '#ff6161',
  fontWeight: 500,
})

function Cart() {
  const { cartItems, selectedItems } = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const isAllSelected = cartItems.length > 0 && selectedItems.length === cartItems.length

  const removeItemFromCart = (id) => {
    dispatch(removeFromCart(id))
  }

  const handleToggleSelect = (id) => {
    dispatch(toggleSelectItem(id))
  }

  const handleSelectAll = () => {
    if (isAllSelected) {
      dispatch(deselectAllItems())
    } else {
      dispatch(selectAllItems())
    }
  }

  const handleCheckout = () => {
    navigate('/checkout')
  }

  const selectedTotal = selectedItems.length > 0
    ? cartItems
        .filter(item => selectedItems.includes(item.id))
        .reduce((sum, item) => sum + (item.price.cost * (item.quantity || 1)), 0)
    : cartItems.reduce((sum, item) => sum + (item.price.cost * (item.quantity || 1)), 0)

  const handleDeleteSelected = () => {
    selectedItems.forEach(id => {
      dispatch(removeFromCart(id))
    })
  }

  if (!cartItems.length) {
    return <EmptyCart />
  }

  return (
    <Component container>
      <LeftComponent item lg={9} md={9} sm={12} xs={12}>
        <Header>
          <Checkbox checked={isAllSelected} onChange={handleSelectAll} />
          <Typography sx={{ fontWeight: 600, fontSize: 18 }}>
            My Cart ({cartItems.length})
          </Typography>
        </Header>
        {cartItems.map((item) => (
          <CartItem 
            key={item.id} 
            item={item} 
            removeItemFromCart={removeItemFromCart}
            updateQuantity={(data) => dispatch(updateQuantity(data))}
            isSelected={selectedItems.includes(item.id)}
            toggleSelect={handleToggleSelect}
          />
        ))}
        <BottomWrapper>
          <Checkbox checked={isAllSelected} onChange={handleSelectAll} />
          <Typography sx={{ fontSize: 14 }}>Select all</Typography>
          {selectedItems.length > 0 && (
            <DeleteSelectedButton onClick={handleDeleteSelected}>
              Delete Selected ({selectedItems.length})
            </DeleteSelectedButton>
          )}
          <Typography sx={{ marginLeft: 'auto', fontSize: 16, fontWeight: 600 }}>
            Subtotal: ₹{selectedTotal}
          </Typography>
          <CheckoutButton variant="contained" onClick={handleCheckout}>
            Proceed to Checkout ({selectedItems.length > 0 ? selectedItems.length : cartItems.length})
          </CheckoutButton>
        </BottomWrapper>
      </LeftComponent>
      <Grid item lg={3} md={3} sm={12} xs={12}>
        <TotalView cartItems={cartItems} />
      </Grid>
    </Component>
  )
}

export default Cart
