import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
    user: {
        username: {
            type: String,
            required: true,
            index: true
        }
    },
    cartItems: [
        {
            product: {
                id: {
                    type: String,
                    required: true
                }
            },
            quantity: {
                type: Number,
                default: 1
            },
            price: {
                price: Number
            }
        }
    ]
}, { timestamps: true });

const Cart = mongoose.model('Cart', cartSchema);

export default Cart;
