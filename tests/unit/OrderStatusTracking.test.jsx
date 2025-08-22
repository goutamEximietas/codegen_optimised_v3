import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderStatusTracking from '../../src/components/OrderStatusTracking';
import { UserContext } from '../../src/contexts/UserContext';

jest.mock('axios');

describe('OrderStatusTracking', () => {
  const userAdmin = { role: 'admin' };
  const userUser = { role: 'user' };

  test('renders loading state initially', () => {
    render(
      <UserContext.Provider value={{ user: userAdmin }}>
        <OrderStatusTracking orderId="123" />
      </UserContext.Provider>
    );
    expect(screen.getByText(/Loading order information/i)).toBeInTheDocument();
  });

  test('renders order details for admin role', async () => {
    axios.get.mockResolvedValue({ data: {
      status: 'Shipped',
      placedAt: '2024-01-01T12:00:00Z',
      customerName: 'John Doe',
      items: [{ itemId: 'item1', itemName: 'Item One', quantity: 2 }],
      shippingAddress: '123 Main St'
    }});

    render(
      <UserContext.Provider value={{ user: userAdmin }}>
        <OrderStatusTracking orderId="123" />
      </UserContext.Provider>
    );

    await waitFor(() => expect(screen.getByText(/Status: Shipped/i)).toBeInTheDocument());
    expect(screen.getByText(/Customer: John Doe/i)).toBeInTheDocument();
    expect(screen.getByText(/Item One/i)).toBeInTheDocument();
  });

  test('renders limited details for user role', async () => {
    axios.get.mockResolvedValue({ data: {
      status: 'Processing',
      placedAt: '2024-01-01T12:00:00Z',
      customerName: 'John Doe',
      items: [{ itemId: 'item1', itemName: 'Item One', quantity: 2 }],
      shippingAddress: '123 Main St'
    }});

    render(
      <UserContext.Provider value={{ user: userUser }}>
        <OrderStatusTracking orderId="123" />
      </UserContext.Provider>
    );

    await waitFor(() => expect(screen.getByText(/Status: Processing/i)).toBeInTheDocument());
    expect(screen.queryByText(/Customer:/i)).not.toBeInTheDocument();
    expect(screen.getByText(/You have limited access to order details./i)).toBeInTheDocument();
  });

  test('shows error message on fetch failure', async () => {
    axios.get.mockRejectedValue({ response: { data: { message: 'Not found' } } });

    render(
      <UserContext.Provider value={{ user: userAdmin }}>
        <OrderStatusTracking orderId="999" />
      </UserContext.Provider>
    );

    expect(await screen.findByRole('alert')).toHaveTextContent('Not found');
  });
});
