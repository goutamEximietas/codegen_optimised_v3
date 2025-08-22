# Frontend Components Documentation

## Overview
This document describes the main frontend components used in the task management application, their responsibilities, and usage.

### OrderSubmissionForm
- Purpose: Allows users to submit new orders.
- Location: `src/components/OrderSubmissionForm.jsx`
- Features: Form validation, OAuth2 token integration, API POST to `/api/v1/orders`.
- Usage: Import and render with `onSuccess` callback prop.

### OrderStatusTracking
- Purpose: Displays order status and tracking information.
- Location: `src/components/OrderStatusTracking.jsx`
- Features: Fetches order data via API GET `/api/v1/orders/{orderId}`, RBAC enforced views.
- Usage: Provide `orderId` prop; requires user context with role.

### InventoryAvailability
- Purpose: Shows inventory availability for items.
- Location: `src/components/InventoryAvailability.jsx`
- Features: Rate limiting API calls, error handling UI.
- Usage: Provide `itemId` prop.

### useOfflineSync Hook
- Purpose: Manages offline data storage and synchronization.
- Location: `src/hooks/useOfflineSync.js`
- Features: Local storage persistence, sync with backend, conflict resolution.
- Usage: Pass storage key, sync function, and conflict resolver.

---

*Document created by SeniorFrontendDeveloper*