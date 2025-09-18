import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/ordersPage';
import { TrackingPage } from './pages/trackingPage';
import { Routes, Route } from "react-router";
import './App.css'
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
    const [cart, setCart] = useState([]);
    const loadCart = async () => {
        const response = await axios.get('/api/cart-items?expand=product');
        setCart(response.data);
    }
    useEffect(() => {
        loadCart();
    }, []);


    return (
        <Routes>
            <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
            <Route path='Checkout' element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
            <Route path='Orders' element={<OrdersPage cart={cart} />} />
            <Route path='tracking' element={<TrackingPage />} />

        </Routes>
    )
}

export default App
