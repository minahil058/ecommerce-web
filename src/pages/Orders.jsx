import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import axios from 'axios'

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        // Flatten: each order has multiple items, show each item as a row
        const allItems = [];
        response.data.orders.forEach(order => {
          order.items.forEach(item => {
            allItems.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: new Date(order.date).toLocaleDateString('en-US', {
                day: '2-digit', month: 'short', year: 'numeric'
              }),
              address: order.address
            });
          });
        });
        // Show newest orders first
        setOrders(allItems.reverse());
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-green-500';
      case 'shipped': return 'bg-blue-500';
      case 'out for delivery': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-orange-400'; // Order Placed / Packing
    }
  };

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div>
        {loading ? (
          <p className='text-center text-gray-500 mt-10'>Loading orders...</p>
        ) : !token ? (
          <p className='text-center text-gray-500 mt-10'>Please login to view your orders.</p>
        ) : orders.length === 0 ? (
          <p className='text-center text-gray-500 mt-10'>No orders yet</p>
        ) : (
          orders.map((item, index) => (
            <div key={index} className='py-4 border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
              <div className='flex items-start gap-6 text-sm'>
                <img className='w-16 sm:w-20' src={item.image?.[0]} alt={item.name} />
                <div>
                  <p className='sm:text-base font-medium'>{item.name}</p>
                  <div className='flex items-center gap-3 mt-2 text-base text-gray-700'>
                    <p className='text-lg'>{currency}{item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>
                  <p className='mt-2'>Date: <span className='text-gray-400'>{item.date}</span></p>
                  <p className='mt-1'>Payment: <span className='text-gray-400'>{item.paymentMethod}</span></p>
                  <p className='mt-1 text-sm'>Shipping to: <span className='text-gray-400'>{item.address?.firstName} {item.address?.lastName}, {item.address?.street}, {item.address?.city}, {item.address?.state} {item.address?.zipcode}</span></p>
                </div>
              </div>
              <div className='md:w-1/2 flex justify-between'>
                <div className='flex items-center gap-2'>
                  <p className={`min-w-2 h-2 rounded-full ${getStatusColor(item.status)}`}></p>
                  <p className='text-sm md:text-base'>{item.status || 'Order Placed'}</p>
                </div>
                <button
                  onClick={fetchOrders}
                  className='border px-4 py-2 text-sm font-medium rounded-sm'
                >
                  Track Order
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
