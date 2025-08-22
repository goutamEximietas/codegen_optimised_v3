import React, { useState, useEffect } from 'react';
import localforage from 'localforage';
import { syncOfflineData } from './syncService';

/**
 * OfflineDataEntry component allows data entry while offline and syncs with backend when online.
 */
const OfflineDataEntry = () => {
  const [itemId, setItemId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [status, setStatus] = useState('');
  const [syncStatus, setSyncStatus] = useState('Idle');

  useEffect(() => {
    // Listen for online event to trigger sync
    const handleOnline = () => {
      setSyncStatus('Syncing...');
      syncOfflineData()
        .then(() => setSyncStatus('Sync completed'))
        .catch(() => setSyncStatus('Sync failed'));
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  const validate = () => {
    if (!itemId) {
      setStatus('Item ID is required');
      return false;
    }
    if (!quantity || isNaN(quantity) || Number(quantity) <= 0) {
      setStatus('Quantity must be a positive number');
      return false;
    }
    setStatus('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const order = { itemId, quantity: Number(quantity), timestamp: Date.now() };
    try {
      // Save order locally
      const offlineOrders = (await localforage.getItem('offlineOrders')) || [];
      offlineOrders.push(order);
      await localforage.setItem('offlineOrders', offlineOrders);
      setStatus('Order saved offline');
      setItemId('');
      setQuantity('');
    } catch (error) {
      setStatus('Failed to save order offline');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} aria-label="Offline Data Entry Form">
        <div>
          <label htmlFor="itemId">Item ID:</label>
          <input
            type="text"
            id="itemId"
            name="itemId"
            value={itemId}
            onChange={(e) => setItemId(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="quantity">Quantity:</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            required
          />
        </div>
        <button type="submit">Save Offline</button>
      </form>
      {status && <p>{status}</p>}
      <p>Sync Status: {syncStatus}</p>
    </div>
  );
};

export default OfflineDataEntry;
