import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import localforage from 'localforage';
import axios from 'axios';
import OfflineDataEntry from '../components/offlineDataEntry/OfflineDataEntry';
import * as syncService from '../components/offlineDataEntry/syncService';

jest.mock('localforage');
jest.mock('axios');

describe('OfflineDataEntry Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form inputs and button', () => {
    render(<OfflineDataEntry />);
    expect(screen.getByLabelText(/Item ID/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save offline/i })).toBeInTheDocument();
  });

  test('validates inputs before saving', () => {
    render(<OfflineDataEntry />);
    fireEvent.click(screen.getByRole('button', { name: /save offline/i }));
    expect(screen.getByText(/Item ID is required/i)).toBeInTheDocument();
  });

  test('saves order offline', async () => {
    localforage.getItem.mockResolvedValue([]);
    localforage.setItem.mockResolvedValue();
    render(<OfflineDataEntry />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /save offline/i }));
    await waitFor(() => expect(screen.getByText(/Order saved offline/i)).toBeInTheDocument());
  });

  test('handles save error', async () => {
    localforage.getItem.mockResolvedValue([]);
    localforage.setItem.mockRejectedValue(new Error('Storage error'));
    render(<OfflineDataEntry />);
    fireEvent.change(screen.getByLabelText(/Item ID/i), { target: { value: 'item123' } });
    fireEvent.change(screen.getByLabelText(/Quantity/i), { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /save offline/i }));
    await waitFor(() => expect(screen.getByText(/Failed to save order offline/i)).toBeInTheDocument());
  });

  test('syncOfflineData called on online event', async () => {
    jest.spyOn(syncService, 'syncOfflineData').mockResolvedValue();
    render(<OfflineDataEntry />);
    window.dispatchEvent(new Event('online'));
    await waitFor(() => expect(screen.getByText(/Syncing.../i)).toBeInTheDocument());
  });
});
