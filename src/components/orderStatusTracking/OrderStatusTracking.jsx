import React, { useState } from 'react';
import axios from 'axios';

/**
 * OrderStatusTracking component fetches and displays the status of an order by orderId.
 */
const OrderStatusTracking = () => {
  const [orderId, setOrderId] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setOrderId(e.target.value);
    setOrderStatus(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!orderId) {
      setError('Order ID is required');
      return;
    }
    setLoading(true);
    setError(null);
    setOrderStatus(null);
    try {
      const response = await axios.get(`/api/v1/orders/${orderId}`);
      if (response.status === 200) {
        setOrderStatus(response.data.status);
      } else {
        setError('Failed to fetch order status');
      }
    } catch (err) {
      setError('Failed to fetch order status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} aria-label="Order Status Tracking Form">
        <label htmlFor="orderId">Order ID:</label>
        <input
          type="text"
          id="orderId"
          name="orderId"
          value={orderId}
          onChange={handleChange}
          aria-invalid={!!error}
          aria-describedby="orderId-error"
          required
        />
        {error && <span id="orderId-error" style={{ color: 'red' }}>{error}</span>}
        <button type="submit" disabled={loading} aria-busy={loading}>
          {loading ? 'Loading...' : 'Check Status'}
        </button>
      </form>
      {orderStatus && <p>Order Status: <strong>{orderStatus}</strong></p>}
    </div>
  );
};

export default OrderStatusTracking;
