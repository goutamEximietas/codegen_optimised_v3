import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import InventoryDisplay from '../components/inventoryDisplay/InventoryDisplay';

jest.mock('axios');

describe('InventoryDisplay Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders input and button', () => {
    render(<InventoryDisplay />);
    expect(screen.getByLabelText(/Item ID/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /check availability/i })).toBeInTheDocument();
  });

  test('validates empty item ID', async () => {
    render(<InventoryDisplay />);
    fireEvent.click(screen.getByRole('button', { name: /check availability/i }));
    expect(await screen.findByText(/Item ID is required/i)).toBeInTheDocument();
  });

  test('fetches and displays inventory data successfully', async () => {
    axios.get.mockResolvedValue({ status: 200, data: { availableQuantity: 100, location: 'Warehouse A' } });
    render(<InventoryDisplay />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.click(screen.getByRole('button', { name: /check availability/i }));
    expect(screen.getByRole('button', { name: /loading/i })).toBeDisabled();
    await waitFor(() => expect(screen.getByText(/Available Quantity: 100/i)).toBeInTheDocument());
    expect(screen.getByText(/Location: Warehouse A/i)).toBeInTheDocument();
  });

  test('handles fetch error', async () => {
    axios.get.mockRejectedValue(new Error('Network error'));
    render(<InventoryDisplay />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.click(screen.getByRole('button', { name: /check availability/i }));
    await waitFor(() => expect(screen.getByText(/Failed to fetch inventory data/i)).toBeInTheDocument());
  });

  test('enforces rate limiting', async () => {
    axios.get.mockResolvedValue({ status: 200, data: { availableQuantity: 50, location: 'Warehouse B' } });
    render(<InventoryDisplay />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.click(screen.getByRole('button', { name: /check availability/i }));
    await waitFor(() => expect(screen.getByText(/Available Quantity: 50/i)).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: /check availability/i }));
    expect(await screen.findByText(/Please wait before making another request/i)).toBeInTheDocument();
  });
});
