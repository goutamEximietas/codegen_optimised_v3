import pytest
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from error_handling.src.error_handling import ErrorHandlingMiddleware

app = FastAPI()
app.add_middleware(ErrorHandlingMiddleware)

@app.get("/error")
async def error_endpoint():
    raise HTTPException(status_code=400, detail="Bad request error")

@app.get("/exception")
async def exception_endpoint():
    raise Exception("Unexpected error")

client = TestClient(app)

def test_http_exception():
    response = client.get("/error")
    assert response.status_code == 400
    json_resp = response.json()
    assert json_resp["code"] == "400"
    assert json_resp["message"] == "Bad request error"
    assert "traceId" in json_resp

def test_unhandled_exception():
    response = client.get("/exception")
    assert response.status_code == 500
    json_resp = response.json()
    assert json_resp["code"] == "internal_error"
    assert json_resp["message"] == "Internal server error"
    assert "traceId" in json_resp
