import Order from '../model/orderSchema.js'
import { v4 as uuidv4 } from 'uuid'

export const createOrder = async (request, response) => {
  try {
    const { username, items, totalAmount } = request.body

    const order = new Order({
      orderId: uuidv4(),
      user: { username },
      items,
      totalAmount,
      status: 'processing',
      paymentStatus: 'success',
    })

    await order.save()
    response.status(201).json({ message: 'Order created successfully', order })
  } catch (error) {
    response.status(500).json({ message: error.message })
  }
}

export const getOrdersByUser = async (request, response) => {
  try {
    const { username } = request.params
    const orders = await Order.find({ 'user.username': username }).sort({ createdAt: -1 })
    response.status(200).json({ orders })
  } catch (error) {
    response.status(500).json({ message: error.message })
  }
}

export const getOrderById = async (request, response) => {
  try {
    const { id } = request.params
    const order = await Order.findOne({ orderId: id })
    if (!order) {
      return response.status(404).json({ message: 'Order not found' })
    }
    response.status(200).json({ order })
  } catch (error) {
    response.status(500).json({ message: error.message })
  }
}

export const updateOrderStatus = async (request, response) => {
  try {
    const { id } = request.params
    const { status } = request.body
    const order = await Order.findOneAndUpdate(
      { orderId: id },
      { status },
      { new: true }
    )
    if (!order) {
      return response.status(404).json({ message: 'Order not found' })
    }
    response.status(200).json({ message: 'Order status updated', order })
  } catch (error) {
    response.status(500).json({ message: error.message })
  }
}
