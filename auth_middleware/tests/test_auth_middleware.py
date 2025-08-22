import pytest
from fastapi import FastAPI, Depends
from fastapi.testclient import TestClient
from auth_middleware import auth_middleware
from fastapi import HTTPException

app = FastAPI()

# Dummy endpoint to test middleware
@app.get("/protected")
async def protected_route(auth=Depends(auth_middleware.AuthMiddleware(["Admin", "OrderManager"]))):
    return {"message": "Access granted"}

client = TestClient(app)

# Mock JWT decode to bypass actual token verification
class DummyAuthMiddleware(auth_middleware.AuthMiddleware):
    async def __call__(self, request):
        # Simulate roles in token
        roles = ["Admin"]
        if not any(role in self.allowed_roles for role in roles):
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return

@pytest.fixture(autouse=True)
def override_auth():
    app.dependency_overrides[auth_middleware.AuthMiddleware] = lambda roles: DummyAuthMiddleware(roles)


def test_access_granted():
    response = client.get("/protected")
    assert response.status_code == 200
    assert response.json() == {"message": "Access granted"}

# Additional tests for API Key and OAuth2 token can be added here
