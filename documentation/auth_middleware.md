# Authentication and Authorization Middleware

## Overview
This middleware provides API authentication and authorization support for OAuth2, JWT, and API Key mechanisms with RBAC enforcement.

## Features
- OAuth2 Authorization Code flow integration
- JWT token validation
- API Key authentication
- Role-Based Access Control (RBAC)

## Usage
Instantiate the middleware with allowed roles and use as a dependency in FastAPI endpoints:

```python
from fastapi import Depends
from auth_middleware import auth_middleware

@app.get("/protected")
async def protected_route(auth=Depends(auth_middleware.AuthMiddleware(["Admin", "OrderManager"]))):
    return {"message": "Access granted"}
```

## Configuration
- Configure OAuth2 authorization and token URLs.
- Set JWT secret key.
- Manage valid API keys.

## Integration
- Integrate middleware in all backend services to enforce security.
- Ensure tokens include roles claim for RBAC.

## Testing
- Unit tests cover authentication flows and RBAC enforcement.

---

This middleware ensures secure and flexible access control across backend services.