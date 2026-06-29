import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL,
  timeout: 10000,
})

export const authApi = {
  login: async (user) => {
    try {
      return await api.post('/login', user)
    } catch (error) {
      console.log('Error while calling login API:', error)
      throw error
    }
  },
  signup: async (user) => {
    try {
      return await api.post('/signup', user)
    } catch (error) {
      console.log('Error while calling signup API:', error)
      throw error
    }
  },
}

export const productApi = {
  getAll: async () => {
    try {
      return await api.get('/products')
    } catch (error) {
      console.log('Error while calling getProducts API:', error)
      throw error
    }
  },
  getById: async (id) => {
    try {
      return await api.get(`/product/${id}`)
    } catch (error) {
      console.log('Error while getting product by id:', error)
      throw error
    }
  },
}

export const cartApi = {
  add: async (cartData) => {
    try {
      return await api.post('/cart/add', cartData)
    } catch (error) {
      console.log('Error while calling addToCart API:', error)
      throw error
    }
  },
  remove: async (cartData) => {
    try {
      return await api.post('/cart/remove', cartData)
    } catch (error) {
      console.log('Error while calling removeFromCart API:', error)
      throw error
    }
  },
  getByUsername: async (username) => {
    try {
      return await api.get(`/cart/${username}`)
    } catch (error) {
      console.log('Error while calling getCart API:', error)
      throw error
    }
  },
  updateQuantity: async (cartData) => {
    try {
      return await api.post('/cart/update', cartData)
    } catch (error) {
      console.log('Error while calling updateCart API:', error)
      throw error
    }
  },
  clear: async (username) => {
    try {
      return await api.post('/cart/clear', { username })
    } catch (error) {
      console.log('Error while calling clearCart API:', error)
      throw error
    }
  },
}

export const paymentApi = {
  payUsingPaytm: async (data) => {
    try {
      const response = await api.post('/payment', data)
      return response.data
    } catch (error) {
      console.log('Error while calling payment API:', error)
      throw error
    }
  },
}

export const orderApi = {
  create: async (orderData) => {
    try {
      return await api.post('/order/create', orderData)
    } catch (error) {
      console.log('Error while creating order:', error)
      throw error
    }
  },
  getByUser: async (username) => {
    try {
      return await api.get(`/orders/${username}`)
    } catch (error) {
      console.log('Error while getting orders:', error)
      throw error
    }
  },
  getById: async (id) => {
    try {
      return await api.get(`/order/${id}`)
    } catch (error) {
      console.log('Error while getting order:', error)
      throw error
    }
  },
}

export const payUsingPaytm = paymentApi.payUsingPaytm

export default api
