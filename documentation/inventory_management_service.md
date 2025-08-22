# Inventory Management Service

## Overview
The Inventory Management Service maintains inventory state and availability, processes inventory updates, and listens to order events via Kafka.

## Technology Stack
- GoLang
- Gin Framework
- Kafka

## API Endpoints
- GET /inventory: Query inventory status
- PUT /inventory/{productId}: Update inventory quantity

## Kafka Integration
- Consumes order events from `orders` topic

## Data Models
- Inventory
- InventoryUpdateRequest

## Error Handling
- Validates input and returns appropriate HTTP status codes

## Testing
- Unit and integration tests

## Configuration
- Kafka brokers configured in code

---

This service is designed for real-time inventory management.