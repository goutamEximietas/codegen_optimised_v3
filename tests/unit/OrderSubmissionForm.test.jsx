import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderSubmissionForm from '../../src/components/OrderSubmissionForm';

jest.mock('axios');

describe('OrderSubmissionForm', () => {
  const onSuccessMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form inputs and submit button', () => {
    render(<OrderSubmissionForm onSuccess={onSuccessMock} />);
    expect(screen.getByLabelText(/Item ID/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Customer Name/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit order/i })).toBeInTheDocument();
  });

  test('validates form inputs and shows errors', async () => {
    render(<OrderSubmissionForm onSuccess={onSuccessMock} />);
    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));
    expect(await screen.findByText(/Item ID is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/Quantity must be a positive number/i)).toBeInTheDocument();
    expect(await screen.findByText(/Customer name is required/i)).toBeInTheDocument();
  });

  test('submits form successfully', async () => {
    axios.post.mockResolvedValue({ data: { orderId: '123' } });
    render(<OrderSubmissionForm onSuccess={onSuccessMock} />);

    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item1' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/Customer Name/i), { target: { value: 'John Doe' } });

    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));

    await waitFor(() => expect(onSuccessMock).toHaveBeenCalledWith({ orderId: '123' }));
  });

  test('shows API error on submission failure', async () => {
    axios.post.mockRejectedValue({ response: { data: { message: 'Invalid order' } } });
    render(<OrderSubmissionForm onSuccess={onSuccessMock} />);

    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item1' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/Customer Name/i), { target: { value: 'John Doe' } });

    fireEvent.click(screen.getByRole('button', { name: /submit order/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid order');
  });
});
