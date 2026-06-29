import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import Home from '../pages/Home/Home.jsx'
import ProductDetail from '../pages/ProductDetail/ProductDetail.jsx'
import Cart from '../pages/Cart/Cart.jsx'
import Checkout from '../pages/Checkout/Checkout.jsx'
import PaymentSuccess from '../pages/PaymentSuccess/PaymentSuccess.jsx'
import Profile from '../pages/Profile/Profile.jsx'
import Orders from '../pages/Orders/Orders.jsx'
import OrderDetail from '../pages/OrderDetail/OrderDetail.jsx'
import NotFound from '../pages/NotFound/NotFound.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'product/:id', element: <ProductDetail /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'payment-success', element: <PaymentSuccess /> },
      { path: 'profile', element: <Profile /> },
      { path: 'orders', element: <Orders /> },
      { path: 'orders/:id', element: <OrderDetail /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])

export default router
