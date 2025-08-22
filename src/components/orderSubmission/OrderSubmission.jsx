import React, { useState } from 'react';
import axios from 'axios';

/**
 * OrderSubmission component allows users to submit new orders.
 * It includes form validation and integrates with /api/v1/orders POST endpoint.
 */
const OrderSubmission = () => {
  const [formData, setFormData] = useState({ itemId: '', quantity: '' });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'
  const [loading, setLoading] = useState(false);

  // Validate form fields
  const validate = () => {
    const newErrors = {};
    if (!formData.itemId) newErrors.itemId = 'Item ID is required';
    if (!formData.quantity) newErrors.quantity = 'Quantity is required';
    else if (isNaN(formData.quantity) || Number(formData.quantity) <= 0) newErrors.quantity = 'Quantity must be a positive number';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
    setSubmitStatus(null);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSubmitStatus(null);
    try {
      const response = await axios.post('/api/v1/orders', {
        itemId: formData.itemId,
        quantity: Number(formData.quantity),
      });
      if (response.status === 201) {
        setSubmitStatus('success');
        setFormData({ itemId: '', quantity: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Order Submission Form">
      <div>
        <label htmlFor="itemId">Item ID:</label>
        <input
          type="text"
          id="itemId"
          name="itemId"
          value={formData.itemId}
          onChange={handleChange}
          aria-invalid={!!errors.itemId}
          aria-describedby="itemId-error"
          required
        />
        {errors.itemId && <span id="itemId-error" style={{ color: 'red' }}>{errors.itemId}</span>}
      </div>
      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          aria-invalid={!!errors.quantity}
          aria-describedby="quantity-error"
          required
          min="1"
        />
        {errors.quantity && <span id="quantity-error" style={{ color: 'red' }}>{errors.quantity}</span>}
      </div>
      <button type="submit" disabled={loading} aria-busy={loading}>
        {loading ? 'Submitting...' : 'Submit Order'}
      </button>
      {submitStatus === 'success' && <p style={{ color: 'green' }}>Order submitted successfully!</p>}
      {submitStatus === 'error' && <p style={{ color: 'red' }}>Failed to submit order. Please try again.</p>}
    </form>
  );
};

export default OrderSubmission;
