from fastapi import Request, HTTPException
from fastapi.security import OAuth2AuthorizationCodeBearer, APIKeyHeader
from typing import List
import jwt

# Dummy secret and API keys for example
JWT_SECRET = "secret"
API_KEYS = {"service-key-123"}

oauth2_scheme = OAuth2AuthorizationCodeBearer(authorizationUrl="https://auth.example.com/oauth/authorize", tokenUrl="https://auth.example.com/oauth/token")
api_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)

class AuthMiddleware:
    def __init__(self, allowed_roles: List[str]):
        self.allowed_roles = allowed_roles

    async def __call__(self, request: Request):
        # Check API Key
        api_key = await api_key_header(request)
        if api_key:
            if api_key not in API_KEYS:
                raise HTTPException(status_code=403, detail="Invalid API Key")
            # API Key authorized
            return

        # Check OAuth2 token
        token = await oauth2_scheme(request)
        try:
            payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        except jwt.PyJWTError:
            raise HTTPException(status_code=401, detail="Invalid token")

        roles = payload.get("roles", [])
        if not any(role in self.allowed_roles for role in roles):
            raise HTTPException(status_code=403, detail="Insufficient permissions")

        # Authorized
        return
