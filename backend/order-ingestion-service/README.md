# Order Ingestion Service

This service is responsible for ingesting orders via REST API and CSV uploads. It produces Kafka messages and stores raw orders in PostgreSQL.

## Technology Stack
- Java 17
- Spring Boot 3
- PostgreSQL
- Kafka

## Setup Instructions
1. Configure PostgreSQL connection in `application.yml`.
2. Configure Kafka producer settings.
3. Build and run the Spring Boot application.

## API Endpoints
Refer to the API specification in `../../docs/order-ingestion-api.yaml`.

## Testing
Unit and integration tests are located in the `src/test` directory.

## Logging and Error Handling
Follows the centralized error handling strategy documented in `../../docs/error-handling-strategy.md`.