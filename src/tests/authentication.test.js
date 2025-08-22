import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { AuthManager, useAuth } from '../components/authentication/AuthManager';

jest.mock('axios');

const TestComponent = () => {
  const { user, login, logout, handleAuthCallback, loading, error } = useAuth();
  return (
    <div>
      <button onClick={login}>Login</button>
      <button onClick={logout}>Logout</button>
      <button onClick={() => handleAuthCallback('testcode')}>Handle Callback</button>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {user && <p>User: {user.sub}</p>}
    </div>
  );
};

describe('AuthManager Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test('renders and provides auth context', () => {
    render(
      <AuthManager>
        <TestComponent />
      </AuthManager>
    );
    expect(screen.getByText(/Login/i)).toBeInTheDocument();
    expect(screen.getByText(/Logout/i)).toBeInTheDocument();
  });

  test('login redirects to OAuth2 authorization URL', () => {
    delete window.location;
    window.location = { href: '' };
    render(
      <AuthManager>
        <TestComponent />
      </AuthManager>
    );
    screen.getByText(/Login/i).click();
    expect(window.location.href).toContain('response_type=code');
  });

  test('handleAuthCallback exchanges code for tokens', async () => {
    axios.post.mockResolvedValue({ status: 200, data: { access_token: 'access123', refresh_token: 'refresh123' } });
    render(
      <AuthManager>
        <TestComponent />
      </AuthManager>
    );
    screen.getByText(/Handle Callback/i).click();
    await waitFor(() => expect(screen.queryByText(/Loading.../i)).not.toBeInTheDocument());
    expect(localStorage.getItem('auth_tokens')).toBeTruthy();
  });

  test('logout clears tokens and user', () => {
    render(
      <AuthManager>
        <TestComponent />
      </AuthManager>
    );
    screen.getByText(/Logout/i).click();
    expect(localStorage.getItem('auth_tokens')).toBeNull();
  });
});
