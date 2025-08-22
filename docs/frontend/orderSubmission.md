# OrderSubmission Component

## Description
The OrderSubmission component provides a form for users to submit new orders.

## Features
- Form inputs for Item ID and Quantity
- Client-side validation for required fields and positive quantity
- Integration with /api/v1/orders POST endpoint
- Displays success or error messages based on submission result

## Usage
Import and include the component in your React application:

```jsx
import OrderSubmission from '../components/orderSubmission/OrderSubmission';

function App() {
  return <OrderSubmission />;
}
```

## Props
This component does not accept any props.

## Notes
- Ensure the backend API endpoint /api/v1/orders is accessible.
- Axios is used for HTTP requests.
- Proper error handling and user feedback are implemented.
