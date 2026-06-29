export const formatPrice = (price) => {
  return `₹${price.toLocaleString()}`
}

export const calculateDiscount = (mrp, cost) => {
  return Math.round(((mrp - cost) / mrp) * 100)
}

export const getCartTotal = (cartItems) => {
  return cartItems.reduce((sum, item) => sum + item.price.cost * item.quantity, 0)
}

export const getCartCount = (cartItems) => {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0)
}
