# API Design Guidelines

## Principles
- Use RESTful design principles.
- Use nouns for resource names, avoid verbs.
- Use plural nouns for collections (e.g., /orders).
- Support filtering, sorting, and pagination.

## Versioning
- Use URI versioning (e.g., /v1/orders).
- Maintain backward compatibility.

## Naming Conventions
- Use camelCase for JSON properties.
- Use lowercase and hyphens for URL paths.

## Error Handling
- Use standard HTTP status codes.
- Provide consistent error response format with error codes and messages.

## Security
- Support OAuth2, JWT, and API Key authentication.
- Enforce RBAC authorization.

## Documentation
- Use OpenAPI 3.0 specifications.
- Include examples and descriptions.

---

These guidelines ensure consistency and maintainability across APIs.