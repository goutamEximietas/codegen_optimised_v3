import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderSubmission from '../components/orderSubmission/OrderSubmission';

jest.mock('axios');

describe('OrderSubmission Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form inputs and submit button', () => {
    render(<OrderSubmission />);
    expect(screen.getByLabelText(/Item ID/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit order/i })).toBeInTheDocument();
  });

  test('validates form inputs before submission', async () => {
    render(<OrderSubmission />);
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(await screen.findByText(/Item ID is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/Quantity is required/i)).toBeInTheDocument();
  });

  test('shows error for invalid quantity', async () => {
    render(<OrderSubmission />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '-5' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(await screen.findByText(/Quantity must be a positive number/i)).toBeInTheDocument();
  });

  test('submits form successfully', async () => {
    axios.post.mockResolvedValue({ status: 201 });
    render(<OrderSubmission />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(screen.getByRole('button', { name: /submitting/i })).toBeDisabled();
    await waitFor(() => expect(screen.getByText(/Order submitted successfully/i)).toBeInTheDocument());
  });

  test('handles submission error', async () => {
    axios.post.mockRejectedValue(new Error('Network error'));
    render(<OrderSubmission />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    await waitFor(() => expect(screen.getByText(/Failed to submit order/i)).toBeInTheDocument());
  });
});
