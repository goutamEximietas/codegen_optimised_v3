# API Contracts Documentation

## Overview
This document details the API endpoints consumed by the frontend application, including request and response formats.

### POST /api/v1/orders
- Description: Submit a new order.
- Request Body:
  ```json
  {
    "itemId": "string",
    "quantity": number,
    "customerName": "string"
  }
  ```
- Response:
  ```json
  {
    "orderId": "string",
    "status": "string",
    "placedAt": "ISO8601 timestamp"
  }
  ```

### GET /api/v1/orders/{orderId}
- Description: Retrieve order status and details.
- Response:
  ```json
  {
    "orderId": "string",
    "status": "string",
    "placedAt": "ISO8601 timestamp",
    "customerName": "string",
    "items": [
      {
        "itemId": "string",
        "itemName": "string",
        "quantity": number
      }
    ],
    "shippingAddress": "string"
  }
  ```

### GET /api/v1/inventory/{itemId}
- Description: Get inventory availability for an item.
- Response:
  ```json
  {
    "itemId": "string",
    "inStock": boolean,
    "quantityAvailable": number,
    "lastUpdated": "ISO8601 timestamp"
  }
  ```

---

*Document created by SeniorFrontendDeveloper*