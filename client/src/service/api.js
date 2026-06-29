import axios from 'axios';

const url = 'http://localhost:8000';

export const authenticateLogin = async (user) => {
    try {
        return await axios.post(`${url}/login`, user)
    } catch (error) {
        console.log('Error while calling login API: ', error);
    }
}

export const authenticateSignup = async (user) => {
    try {
        return await axios.post(`${url}/signup`, user)
    } catch (error) {
        console.log('Error while calling Signup API: ', error);
    }
}

export const getProductById = async (id) => {
    try {
        return await axios.get(`${url}/product/${id}`);
    } catch (error) {
        console.log('Error while getting product by id response', error);
    }
}

export const getProducts = async () => {
    try {
        return await axios.get(`${url}/products`);
    } catch (error) {
        console.log('Error while calling getProducts API: ', error);
    }
}

export const addToCartApi = async (cartData) => {
    try {
        return await axios.post(`${url}/cart/add`, cartData);
    } catch (error) {
        console.log('Error while calling addToCart API: ', error);
    }
}

export const removeFromCartApi = async (cartData) => {
    try {
        return await axios.post(`${url}/cart/remove`, cartData);
    } catch (error) {
        console.log('Error while calling removeFromCart API: ', error);
    }
}

export const getCartByUsername = async (username) => {
    try {
        return await axios.get(`${url}/cart/${username}`);
    } catch (error) {
        console.log('Error while calling getCart API: ', error);
    }
}

export const updateCartItemQuantityApi = async (cartData) => {
    try {
        return await axios.post(`${url}/cart/update`, cartData);
    } catch (error) {
        console.log('Error while calling updateCart API: ', error);
    }
}

export const clearCartApi = async (username) => {
    try {
        return await axios.post(`${url}/cart/clear`, { username });
    } catch (error) {
        console.log('Error while calling clearCart API: ', error);
    }
}

export  const payUsingPaytm = async (data) => {
    try {
        let response = await axios.post(`${url}/payment`, data);
        return response.data;
    } catch (error) {
        console.log('Error', error);
    }
}
