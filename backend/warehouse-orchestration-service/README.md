# Warehouse Orchestration Service

This service orchestrates warehouse operations, integrates with IoT devices via MQTT and gRPC, and manages Neo4j and PostgreSQL databases.

## Technology Stack
- Python 3
- FastAPI
- Neo4j
- PostgreSQL
- MQTT
- gRPC

## Setup Instructions
1. Configure databases and MQTT/gRPC in `config.yaml`.
2. Run the FastAPI application with `uvicorn main:app --reload`.

## API Endpoints
Refer to the API specification in `../../docs/warehouse-orchestration-api.yaml`.

## Testing
Unit and integration tests should be added in the `tests` directory.

## Logging and Error Handling
Follows the centralized error handling strategy documented in `../../docs/error-handling-strategy.md`.