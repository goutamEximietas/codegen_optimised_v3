# API Integration Details

## Endpoints Used
- POST /api/v1/orders: Submit new orders
- GET /api/v1/orders/{orderId}: Fetch order status
- GET /api/v1/inventory/{itemId}: Fetch inventory availability
- POST /api/v1/auth/token: Exchange OAuth2 code for tokens
- POST /api/v1/auth/refresh: Refresh access token

## HTTP Client
- Axios is used for all API requests
- Authentication tokens are attached to requests where required

## Error Handling
- Components handle API errors and provide user feedback
- Rate limiting is implemented on inventory API calls
