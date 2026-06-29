import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { productApi } from '../../services/api.js'

export const getProducts = createAsyncThunk(
  'product/getProducts',
  async () => {
    const response = await productApi.getAll()
    return response.data
  }
)

export const getProductById = createAsyncThunk(
  'product/getProductById',
  async (id) => {
    const response = await productApi.getById(id)
    return response.data
  }
)

const initialState = {
  products: [],
  selectedProduct: null,
  loading: false,
  error: null,
}

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(getProductById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedProduct = action.payload
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export const { clearSelectedProduct } = productSlice.actions

export default productSlice.reducer
