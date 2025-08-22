import localforage from 'localforage';
import axios from 'axios';

/**
 * syncOfflineData syncs locally stored offline orders with the backend API.
 * It attempts to send each order and removes it from local storage upon success.
 * Implements basic conflict handling by retrying failed requests.
 */
export const syncOfflineData = async () => {
  const offlineOrders = (await localforage.getItem('offlineOrders')) || [];
  if (offlineOrders.length === 0) return;

  const remainingOrders = [];

  for (const order of offlineOrders) {
    try {
      const response = await axios.post('/api/v1/orders', {
        itemId: order.itemId,
        quantity: order.quantity,
      });
      if (response.status !== 201) {
        remainingOrders.push(order);
      }
    } catch (error) {
      remainingOrders.push(order);
    }
  }

  await localforage.setItem('offlineOrders', remainingOrders);
};
