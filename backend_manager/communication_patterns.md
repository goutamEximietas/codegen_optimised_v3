# Communication Patterns

## Asynchronous Messaging
- Kafka is used as the backbone for event-driven communication.
- Order Ingestion Service publishes order events to Kafka topics.
- Inventory Management Service consumes order events to update inventory.
- Warehouse Orchestration Service listens to inventory and order events for orchestration.

## Synchronous APIs
- REST APIs are exposed by each service for CRUD operations and external integrations.
- API Gateway routes requests and enforces security policies.

## Event Flow Example
1. Client submits order via Order Ingestion REST API.
2. Order Ingestion Service validates and publishes order event to Kafka.
3. Inventory Management Service consumes order event, updates inventory, and publishes inventory update event.
4. Warehouse Orchestration Service consumes inventory update event and triggers warehouse tasks.

---

This pattern ensures loose coupling and scalability.