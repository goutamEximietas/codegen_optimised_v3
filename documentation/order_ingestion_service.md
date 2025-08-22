# Order Ingestion Service

## Overview
The Order Ingestion Service is responsible for receiving incoming orders via REST API, validating them, and publishing order events to Kafka topics.

## Technology Stack
- Java 17
- Spring Boot 3
- Kafka

## API Endpoints
- POST /orders: Create a new order

## Kafka Integration
- Publishes order events to the `orders` topic

## Data Models
- OrderRequest: Contains customerId and list of order items
- OrderResponse: Contains orderId and status

## Error Handling
- Validates input and returns appropriate HTTP status codes

## Testing
- Unit tests for controller and service layers

## Configuration
- Kafka bootstrap servers configured in application.yml

---

This service is designed for high throughput and low latency order ingestion.