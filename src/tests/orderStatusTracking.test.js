import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderStatusTracking from '../components/orderStatusTracking/OrderStatusTracking';

jest.mock('axios');

describe('OrderStatusTracking Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders input and button', () => {
    render(<OrderStatusTracking />);
    expect(screen.getByLabelText(/Order ID/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /check status/i })).toBeInTheDocument();
  });

  test('validates empty order ID', async () => {
    render(<OrderStatusTracking />);
    fireEvent.click(screen.getByRole('button', { name: /check status/i }));
    expect(await screen.findByText(/Order ID is required/i)).toBeInTheDocument();
  });

  test('fetches and displays order status successfully', async () => {
    axios.get.mockResolvedValue({ status: 200, data: { status: 'Shipped' } });
    render(<OrderStatusTracking />);
    fireEvent.change(screen.getByLabelText(/Order ID/i), { target: { value: 'order123' } });
    fireEvent.click(screen.getByRole('button', { name: /check status/i }));
    expect(screen.getByRole('button', { name: /loading/i })).toBeDisabled();
    await waitFor(() => expect(screen.getByText(/Order Status: Shipped/i)).toBeInTheDocument());
  });

  test('handles fetch error', async () => {
    axios.get.mockRejectedValue(new Error('Network error'));
    render(<OrderStatusTracking />);
    fireEvent.change(screen.getByLabelText(/Order ID/i), { target: { value: 'order123' } });
    fireEvent.click(screen.getByRole('button', { name: /check status/i }));
    await waitFor(() => expect(screen.getByText(/Failed to fetch order status/i)).toBeInTheDocument());
  });
});
