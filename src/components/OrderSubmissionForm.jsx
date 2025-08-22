import React, { useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

/**
 * OrderSubmissionForm Component
 *
 * Renders a form for submitting orders with validation.
 * Integrates with /api/v1/orders POST endpoint using OAuth2 token.
 *
 * Props:
 * - onSuccess: callback function called on successful submission
 *
 * State:
 * - formData: object holding form input values
 * - errors: object holding validation error messages
 * - submitting: boolean indicating submission in progress
 * - apiError: string for API error messages
 */

const OrderSubmissionForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    itemId: '',
    quantity: '',
    customerName: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  // Validate form fields
  const validate = () => {
    const newErrors = {};
    if (!formData.itemId.trim()) newErrors.itemId = 'Item ID is required';
    if (!formData.quantity || isNaN(formData.quantity) || Number(formData.quantity) <= 0) {
      newErrors.quantity = 'Quantity must be a positive number';
    }
    if (!formData.customerName.trim()) newErrors.customerName = 'Customer name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setApiError('');
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setApiError('');

    try {
      // OAuth2 token assumed to be handled by axios interceptor
      const response = await axios.post('/api/v1/orders', {
        itemId: formData.itemId.trim(),
        quantity: Number(formData.quantity),
        customerName: formData.customerName.trim(),
      });
      onSuccess(response.data);
      setFormData({ itemId: '', quantity: '', customerName: '' });
    } catch (error) {
      if (error.response) {
        setApiError(error.response.data.message || 'Failed to submit order');
      } else {
        setApiError('Network error or server unavailable');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="itemId">Item ID:</label>
        <input
          type="text"
          id="itemId"
          name="itemId"
          value={formData.itemId}
          onChange={handleChange}
          disabled={submitting}
          aria-describedby="itemIdError"
          required
        />
        {errors.itemId && <span id="itemIdError" style={{ color: 'red' }}>{errors.itemId}</span>}
      </div>

      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          disabled={submitting}
          aria-describedby="quantityError"
          required
          min="1"
        />
        {errors.quantity && <span id="quantityError" style={{ color: 'red' }}>{errors.quantity}</span>}
      </div>

      <div>
        <label htmlFor="customerName">Customer Name:</label>
        <input
          type="text"
          id="customerName"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          disabled={submitting}
          aria-describedby="customerNameError"
          required
        />
        {errors.customerName && <span id="customerNameError" style={{ color: 'red' }}>{errors.customerName}</span>}
      </div>

      {apiError && <div role="alert" style={{ color: 'red' }}>{apiError}</div>}

      <button type="submit" disabled={submitting} aria-busy={submitting}>
        {submitting ? 'Submitting...' : 'Submit Order'}
      </button>
    </form>
  );
};

OrderSubmissionForm.propTypes = {
  onSuccess: PropTypes.func.isRequired,
};

export default OrderSubmissionForm;
