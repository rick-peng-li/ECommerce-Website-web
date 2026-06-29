import express from  'express';
import { getProductById, getProducts } from '../controller/product-controller.js';
import { userSignUp, userLogIn } from '../controller/user-controller.js';
import { addItemInCart, removeItemFromCart, getCartByUsername, updateCartItemQuantity, clearCart } from '../controller/cart-controller.js';
import { addPaymentGateway, paymentResponse } from '../controller/payment-controller.js';

const router = express.Router();

//login & signup
router.post('/signup', userSignUp);
router.post('/login', userLogIn);

//products
router.get('/products', getProducts);
router.get('/product/:id', getProductById);

//cart
router.post('/cart/add', addItemInCart);
router.post('/cart/remove', removeItemFromCart);
router.get('/cart/:username', getCartByUsername);
router.post('/cart/update', updateCartItemQuantity);
router.post('/cart/clear', clearCart);

//payment
router.post('/payment', addPaymentGateway);
router.post('/callback', paymentResponse);

export default router;
