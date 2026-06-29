import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { productApi, cartApi } from '../../services/api.js'

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ id, quantity = 1 }) => {
    const response = await productApi.getById(id)
    const product = response.data
    return { ...product, quantity }
  }
)

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (id) => {
    return id
  }
)

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (username) => {
    const response = await cartApi.getByUsername(username)
    return response.data
  }
)

export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (username) => {
    await cartApi.clear(username)
    return []
  }
)

const initialState = {
  cartItems: [],
  selectedItems: [],
  loading: false,
  error: null,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.cartItems.find((item) => item.id === id)
      if (item) {
        item.quantity = quantity
      }
    },
    toggleSelectItem: (state, action) => {
      const id = action.payload
      const index = state.selectedItems.indexOf(id)
      if (index === -1) {
        state.selectedItems.push(id)
      } else {
        state.selectedItems.splice(index, 1)
      }
    },
    selectAllItems: (state) => {
      state.selectedItems = state.cartItems.map(item => item.id)
    },
    deselectAllItems: (state) => {
      state.selectedItems = []
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCart.pending, (state) => {
        state.loading = true
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false
        const existingItem = state.cartItems.find(
          (item) => item.id === action.payload.id
        )
        if (existingItem) {
          existingItem.quantity += action.payload.quantity
        } else {
          state.cartItems.push(action.payload)
        }
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.cartItems = state.cartItems.filter(
          (item) => item.id !== action.payload
        )
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.cartItems = action.payload.cartItems || []
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.cartItems = []
      })
  },
})

export const { updateQuantity, toggleSelectItem, selectAllItems, deselectAllItems } = cartSlice.actions

export default cartSlice.reducer
