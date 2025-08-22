# Inventory Management Service

This service manages inventory and stock levels, consuming order-created Kafka topic and providing REST APIs.

## Technology Stack
- GoLang
- Gin Framework
- PostgreSQL
- Redis
- Kafka

## Setup Instructions
1. Configure database and Redis in `config.yaml`.
2. Run the Go application with `go run main.go`.

## API Endpoints
Refer to the API specification in `../../docs/inventory-management-api.yaml`.

## Testing
Unit and integration tests should be added in the `tests` directory.

## Logging and Error Handling
Follows the centralized error handling strategy documented in `../../docs/error-handling-strategy.md`.