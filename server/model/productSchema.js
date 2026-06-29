import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true
  },
  url: String,
  detailUrl: String,
  title: {
    shortTitle: String,
    longTitle: String
  },
  price: {
    mrp: Number,
    cost: Number,
    discount: String
  },
  quantity: {
    type: Number,
    default: 1
  },
  description: String,
  discount: String,
  tagline: String
}, { timestamps: true })

const Product = mongoose.model('product', productSchema)

export default Product
