import Cart from '../model/cartSchema.js';

export const addItemInCart = async (request, response) => {
    try {
        const { username, productId, price, quantity } = request.body;
        
        let cart = await Cart.findOne({ 'user.username': username });
        
        if (!cart) {
            cart = new Cart({
                user: { username },
                cartItems: []
            });
        }
        
        const existingItem = cart.cartItems.find(
            item => item.product.id === productId
        );
        
        if (existingItem) {
            existingItem.quantity += quantity || 1;
        } else {
            cart.cartItems.push({
                product: { id: productId },
                quantity: quantity || 1,
                price: { price }
            });
        }
        
        await cart.save();
        response.status(200).json({ message: 'Item added to cart successfully', cart });
        
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

export const removeItemFromCart = async (request, response) => {
    try {
        const { username, productId } = request.body;
        
        const cart = await Cart.findOne({ 'user.username': username });
        
        if (!cart) {
            return response.status(404).json({ message: 'Cart not found' });
        }
        
        cart.cartItems = cart.cartItems.filter(
            item => item.product.id !== productId
        );
        
        await cart.save();
        response.status(200).json({ message: 'Item removed from cart', cart });
        
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

export const getCartByUsername = async (request, response) => {
    try {
        const { username } = request.params;
        
        const cart = await Cart.findOne({ 'user.username': username });
        
        if (!cart) {
            return response.status(200).json({ cartItems: [] });
        }
        
        response.status(200).json(cart);
        
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

export const updateCartItemQuantity = async (request, response) => {
    try {
        const { username, productId, quantity } = request.body;
        
        const cart = await Cart.findOne({ 'user.username': username });
        
        if (!cart) {
            return response.status(404).json({ message: 'Cart not found' });
        }
        
        const item = cart.cartItems.find(
            item => item.product.id === productId
        );
        
        if (!item) {
            return response.status(404).json({ message: 'Item not found in cart' });
        }
        
        if (quantity <= 0) {
            cart.cartItems = cart.cartItems.filter(
                item => item.product.id !== productId
            );
        } else {
            item.quantity = quantity;
        }
        
        await cart.save();
        response.status(200).json({ message: 'Cart updated', cart });
        
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

export const clearCart = async (request, response) => {
    try {
        const { username } = request.body;
        
        const cart = await Cart.findOne({ 'user.username': username });
        
        if (!cart) {
            return response.status(404).json({ message: 'Cart not found' });
        }
        
        cart.cartItems = [];
        await cart.save();
        
        response.status(200).json({ message: 'Cart cleared', cart });
        
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};
