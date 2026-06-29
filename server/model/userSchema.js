import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
    trim: true,
    minLength: 5,
    maxLength: 20
  },
  lastname: {
    type: String,
    required: true,
    trim: true,
    minLength: 5,
    maxLength: 20
  },
  username: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    index: true,
    lowercase: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  phone: String
}, { timestamps: true })

const User = mongoose.model('user', userSchema)

export default User
