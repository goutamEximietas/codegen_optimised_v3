# Error Handling Strategy

## Overview
This document defines the error handling strategy for all backend microservices.

## Error Codes
- Use a consistent error code format: `ERR_<SERVICE>_<CODE>`
- Example: `ERR_ORDER_001` for order ingestion errors.
- Categorize errors by type: validation, authentication, authorization, database, external API, internal server errors.

## Logging
- Log all errors with severity levels (ERROR, WARN, INFO).
- Include `traceId` in all logs for correlation.
- Avoid logging sensitive information.

## TraceId Propagation
- Generate a unique `traceId` per request.
- Propagate `traceId` across service calls and asynchronous messaging.
- Include `traceId` in error responses and logs.

## Error Response Format
- Use a standard JSON error response:
  ```json
  {
    "errorCode": "ERR_ORDER_001",
    "message": "Detailed error message",
    "traceId": "<traceId>"
  }
  ```

## Retry and Circuit Breaker
- Implement retry logic with exponential backoff for transient errors.
- Use circuit breakers to prevent cascading failures.

## Dead Letter Queue (DLQ)
- Route failed Kafka messages to DLQ after retries.
- Monitor DLQ for manual intervention.

## Security
- Sanitize error messages to avoid leaking sensitive data.
