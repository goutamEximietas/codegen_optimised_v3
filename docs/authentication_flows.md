# Authentication Flows Documentation

## Overview
This document describes the OAuth2 and JWT authentication flows used in the frontend application.

## OAuth2 Flow
- Authorization Code Grant with PKCE
- User redirected to authorization server for login
- Backend exchanges authorization code for access and refresh tokens
- Tokens stored securely (HttpOnly cookies or memory)

## Token Usage
- Access tokens attached to API requests via Axios interceptors
- Refresh tokens used by backend to obtain new access tokens

## Token Refresh
- Silent refresh before access token expiry
- Automatic logout on refresh failure

## Security Considerations
- Use HTTPS for all communications
- Protect against XSS and CSRF
- Secure token storage

---

*Document created by SeniorFrontendDeveloper*