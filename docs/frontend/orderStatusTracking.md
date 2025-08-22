# OrderStatusTracking Component

## Description
The OrderStatusTracking component allows users to input an order ID and fetch the current status of that order.

## Features
- Input field for Order ID
- Fetches order status from /api/v1/orders/{orderId} GET endpoint
- Displays order status or error messages

## Usage
Import and use the component in your React application:

```jsx
import OrderStatusTracking from '../components/orderStatusTracking/OrderStatusTracking';

function App() {
  return <OrderStatusTracking />;
}
```

## Props
This component does not accept any props.

## Notes
- Ensure backend API endpoint /api/v1/orders/{orderId} is accessible.
- Axios is used for HTTP requests.
- Proper error handling is implemented.
