# Authentication Module

## Description
The AuthManager component provides OAuth2 authentication flow integration and JWT token management.

## Features
- OAuth2 login redirect flow
- Token storage and refresh handling
- Authentication context and hooks for app-wide usage
- Error handling and user feedback

## Usage
Wrap your app with AuthManager and use useAuth hook:

```jsx
import { AuthManager, useAuth } from '../components/authentication/AuthManager';

function App() {
  return (
    <AuthManager>
      {/* Your app components */}
    </AuthManager>
  );
}
```

## Notes
- Requires backend endpoints for token exchange and refresh
- Environment variables REACT_APP_OAUTH_CLIENT_ID and REACT_APP_OAUTH_AUTHORIZE_URL must be set
