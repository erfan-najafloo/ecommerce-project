import './ordersPage.css'
import { Header } from '../../components/Header';
import {useEffect, useState } from 'react';
import axios from 'axios';

import { OrdersGrid } from './OrdersGrid';

export function OrdersPage({ cart }) {
  const [orders, setOrdersOrders] = useState([]);
  useEffect(() => {
    axios.get('/api/Orders?expand=products')
      .then((response) => {
        setOrdersOrders(response.data);
      });
  }, []);
  return (
    <>
      <title>Orders</title>
      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} />
      </div>
    </>

  );
}