import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

/**
 * AuthContext provides authentication state and methods.
 */
const AuthContext = createContext(null);

const TOKEN_STORAGE_KEY = 'auth_tokens';

/**
 * Helper to get tokens from localStorage
 */
const getStoredTokens = () => {
  const tokens = localStorage.getItem(TOKEN_STORAGE_KEY);
  return tokens ? JSON.parse(tokens) : null;
};

/**
 * Helper to store tokens in localStorage
 */
const storeTokens = (tokens) => {
  localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokens));
};

/**
 * Helper to remove tokens from localStorage
 */
const clearTokens = () => {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
};

/**
 * AuthManager component provides OAuth2 login, token management, and context provider.
 */
export const AuthManager = ({ children }) => {
  const [tokens, setTokens] = useState(getStoredTokens());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to parse JWT token payload
  const parseJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          })
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch {
      return null;
    }
  };

  // Check if access token is expired
  const isTokenExpired = (token) => {
    const payload = parseJwt(token);
    if (!payload || !payload.exp) return true;
    const now = Math.floor(Date.now() / 1000);
    return payload.exp < now;
  };

  // Refresh access token using refresh token
  const refreshAccessToken = async () => {
    if (!tokens?.refresh_token) {
      logout();
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post('/api/v1/auth/refresh', {
        refresh_token: tokens.refresh_token,
      });
      if (response.status === 200) {
        const newTokens = {
          access_token: response.data.access_token,
          refresh_token: response.data.refresh_token || tokens.refresh_token,
        };
        setTokens(newTokens);
        storeTokens(newTokens);
        setError(null);
      } else {
        logout();
      }
    } catch (err) {
      logout();
    } finally {
      setLoading(false);
    }
  };

  // Login function to initiate OAuth2 flow
  const login = () => {
    // Redirect to OAuth2 authorization endpoint
    const clientId = process.env.REACT_APP_OAUTH_CLIENT_ID;
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback');
    const scope = encodeURIComponent('openid profile email');
    const authUrl = `${process.env.REACT_APP_OAUTH_AUTHORIZE_URL}?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}`;
    window.location.href = authUrl;
  };

  // Logout function
  const logout = () => {
    setTokens(null);
    setUser(null);
    clearTokens();
  };

  // Handle OAuth2 callback to exchange code for tokens
  const handleAuthCallback = async (code) => {
    try {
      setLoading(true);
      const response = await axios.post('/api/v1/auth/token', { code });
      if (response.status === 200) {
        const newTokens = {
          access_token: response.data.access_token,
          refresh_token: response.data.refresh_token,
        };
        setTokens(newTokens);
        storeTokens(newTokens);
        setError(null);
      } else {
        setError('Failed to authenticate');
      }
    } catch (err) {
      setError('Failed to authenticate');
    } finally {
      setLoading(false);
    }
  };

  // Effect to check token expiration and refresh if needed
  useEffect(() => {
    if (tokens?.access_token) {
      if (isTokenExpired(tokens.access_token)) {
        refreshAccessToken();
      } else {
        const payload = parseJwt(tokens.access_token);
        setUser(payload);
      }
    }
  }, [tokens]);

  return (
    <AuthContext.Provider value={{ user, tokens, login, logout, handleAuthCallback, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * useAuth hook to access authentication context
 */
export const useAuth = () => {
  return useContext(AuthContext);
};
