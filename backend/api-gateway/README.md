# API Gateway

This gateway enforces OAuth2, API Key, JWT authentication and RBAC authorization for backend services.

## Technology Stack
- GoLang
- Gin Framework

## Setup Instructions
1. Configure authentication and RBAC settings in `config.yaml`.
2. Run the gateway with `go run main.go`.

## Features
- Health check endpoint
- Placeholder for security middleware implementation

## Testing
Add unit and integration tests in the `tests` directory.

## Logging and Error Handling
Follows the centralized error handling strategy documented in `../../docs/error-handling-strategy.md`.