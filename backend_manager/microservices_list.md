# Microservices List and Responsibilities

## Order Ingestion Service
- Technology: Java 17, Spring Boot 3
- Responsibilities:
  - Receive and validate incoming orders via REST API
  - Publish order events to Kafka topics
  - Ensure idempotency and data integrity

## Inventory Management Service
- Technology: GoLang, Gin Framework
- Responsibilities:
  - Maintain inventory state and availability
  - Consume order events from Kafka
  - Update inventory accordingly
  - Expose REST API for inventory queries and updates

## Warehouse Orchestration Service
- Technology: Python, FastAPI
- Responsibilities:
  - Coordinate warehouse workflows
  - Integrate with IoT devices via MQTT and gRPC
  - Manage task assignments and status tracking

---

Each service is independently deployable and scalable.