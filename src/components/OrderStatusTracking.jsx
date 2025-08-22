import React, { useEffect, useState, useContext } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import { UserContext } from '../contexts/UserContext';

/**
 * OrderStatusTracking Component
 *
 * Displays order status and tracking information for a given orderId.
 * Enforces Role-Based Access Control (RBAC) to restrict views based on user roles.
 *
 * Props:
 * - orderId: string - ID of the order to track
 *
 * State:
 * - orderData: object holding order details
 * - loading: boolean indicating data fetch in progress
 * - error: string for error messages
 *
 * RBAC:
 * - 'admin' and 'manager' roles can see full details
 * - 'user' role sees limited information
 */

const OrderStatusTracking = ({ orderId }) => {
  const { user } = useContext(UserContext); // Assumes user context provides role info
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!orderId) {
      setError('Order ID is required');
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get(`/api/v1/orders/${orderId}`);
        setOrderData(response.data);
      } catch (err) {
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch order data');
        } else {
          setError('Network error or server unavailable');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) return <div>Loading order information...</div>;
  if (error) return <div role="alert" style={{ color: 'red' }}>{error}</div>;
  if (!orderData) return <div>No order data available.</div>;

  // RBAC enforcement
  const { role } = user || {};
  const canViewFullDetails = role === 'admin' || role === 'manager';

  return (
    <div>
      <h2>Order Status for ID: {orderId}</h2>
      <p>Status: {orderData.status}</p>
      <p>Placed On: {new Date(orderData.placedAt).toLocaleString()}</p>

      {canViewFullDetails ? (
        <>
          <p>Customer: {orderData.customerName}</p>
          <p>Items:</p>
          <ul>
            {orderData.items.map((item) => (
              <li key={item.itemId}>
                {item.itemName} - Quantity: {item.quantity}
              </li>
            ))}
          </ul>
          <p>Shipping Address: {orderData.shippingAddress}</p>
        </>
      ) : (
        <p>You have limited access to order details.</p>
      )}
    </div>
  );
};

OrderStatusTracking.propTypes = {
  orderId: PropTypes.string.isRequired,
};

export default OrderStatusTracking;
