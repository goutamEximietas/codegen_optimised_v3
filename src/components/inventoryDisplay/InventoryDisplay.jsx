import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

/**
 * InventoryDisplay component fetches and displays inventory availability for a given itemId.
 * Implements frontend rate limiting to avoid excessive API calls.
 */
const InventoryDisplay = () => {
  const [itemId, setItemId] = useState('');
  const [inventory, setInventory] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Ref to track last API call timestamp for rate limiting
  const lastCallTimestamp = useRef(0);
  const RATE_LIMIT_INTERVAL = 5000; // 5 seconds

  const handleChange = (e) => {
    setItemId(e.target.value);
    setInventory(null);
    setError(null);
  };

  const fetchInventory = async (id) => {
    const now = Date.now();
    if (now - lastCallTimestamp.current < RATE_LIMIT_INTERVAL) {
      setError('Please wait before making another request.');
      return;
    }
    setLoading(true);
    setError(null);
    setInventory(null);
    try {
      const response = await axios.get(`/api/v1/inventory/${id}`);
      if (response.status === 200) {
        setInventory(response.data);
      } else {
        setError('Failed to fetch inventory data');
      }
      lastCallTimestamp.current = now;
    } catch (err) {
      setError('Failed to fetch inventory data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemId) {
      setError('Item ID is required');
      return;
    }
    fetchInventory(itemId);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} aria-label="Inventory Availability Form">
        <label htmlFor="itemId">Item ID:</label>
        <input
          type="text"
          id="itemId"
          name="itemId"
          value={itemId}
          onChange={handleChange}
          aria-invalid={!!error}
          aria-describedby="itemId-error"
          required
        />
        {error && <span id="itemId-error" style={{ color: 'red' }}>{error}</span>}
        <button type="submit" disabled={loading} aria-busy={loading}>
          {loading ? 'Loading...' : 'Check Availability'}
        </button>
      </form>
      {inventory && (
        <div>
          <h3>Inventory Details</h3>
          <p>Item ID: {itemId}</p>
          <p>Available Quantity: {inventory.availableQuantity}</p>
          <p>Location: {inventory.location}</p>
        </div>
      )}
    </div>
  );
};

export default InventoryDisplay;
