import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import InventoryAvailability from '../../src/components/InventoryAvailability';

jest.mock('axios');

describe('InventoryAvailability', () => {
  test('renders loading state initially', () => {
    render(<InventoryAvailability itemId="item1" />);
    expect(screen.getByText(/Loading inventory availability/i)).toBeInTheDocument();
  });

  test('renders availability data', async () => {
    axios.get.mockResolvedValue({ data: {
      inStock: true,
      quantityAvailable: 10,
      lastUpdated: '2024-01-01T12:00:00Z'
    }});

    render(<InventoryAvailability itemId="item1" />);

    await waitFor(() => expect(screen.getByText(/In Stock: Yes/i)).toBeInTheDocument());
    expect(screen.getByText(/Quantity Available: 10/i)).toBeInTheDocument();
  });

  test('shows error message on fetch failure', async () => {
    axios.get.mockRejectedValue({ response: { data: { message: 'Not found' } } });

    render(<InventoryAvailability itemId="item1" />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Not found');
  });
});
