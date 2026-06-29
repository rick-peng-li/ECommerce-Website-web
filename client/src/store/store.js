import { configureStore } from '@reduxjs/toolkit'
import productSlice from './slices/productSlice.js'
import cartSlice from './slices/cartSlice.js'

const store = configureStore({
  reducer: {
    product: productSlice,
    cart: cartSlice,
  },
})

export default store
