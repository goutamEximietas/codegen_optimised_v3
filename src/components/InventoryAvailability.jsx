import React, { useEffect, useState, useRef } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

/**
 * InventoryAvailability Component
 *
 * Displays availability status of an inventory item.
 * Implements client-side rate limiting to avoid excessive API calls.
 * Shows error UI on failures.
 *
 * Props:
 * - itemId: string - ID of the inventory item
 *
 * State:
 * - availability: object with stock info
 * - loading: boolean indicating fetch in progress
 * - error: string for error messages
 */

const RATE_LIMIT_INTERVAL_MS = 5000; // 5 seconds

const InventoryAvailability = ({ itemId }) => {
  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const lastFetchTimeRef = useRef(0);

  useEffect(() => {
    if (!itemId) {
      setError('Item ID is required');
      setAvailability(null);
      return;
    }

    const now = Date.now();
    if (now - lastFetchTimeRef.current < RATE_LIMIT_INTERVAL_MS) {
      // Skip fetch due to rate limiting
      return;
    }

    const fetchAvailability = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get(`/api/v1/inventory/${itemId}`);
        setAvailability(response.data);
        lastFetchTimeRef.current = Date.now();
      } catch (err) {
        if (err.response) {
          setError(err.response.data.message || 'Failed to fetch inventory data');
        } else {
          setError('Network error or server unavailable');
        }
        setAvailability(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAvailability();
  }, [itemId]);

  if (loading) return <div>Loading inventory availability...</div>;
  if (error) return <div role="alert" style={{ color: 'red' }}>{error}</div>;
  if (!availability) return <div>No availability data.</div>;

  return (
    <div>
      <h3>Inventory Availability for Item ID: {itemId}</h3>
      <p>In Stock: {availability.inStock ? 'Yes' : 'No'}</p>
      <p>Quantity Available: {availability.quantityAvailable}</p>
      <p>Last Updated: {new Date(availability.lastUpdated).toLocaleString()}</p>
    </div>
  );
};

InventoryAvailability.propTypes = {
  itemId: PropTypes.string.isRequired,
};

export default InventoryAvailability;
