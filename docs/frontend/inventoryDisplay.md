# InventoryDisplay Component

## Description
The InventoryDisplay component allows users to check the availability of inventory for a specific item.

## Features
- Input field for Item ID
- Fetches inventory data from /api/v1/inventory/{itemId} GET endpoint
- Implements frontend rate limiting to prevent excessive API calls
- Displays inventory details or error messages

## Usage
Import and use the component in your React application:

```jsx
import InventoryDisplay from '../components/inventoryDisplay/InventoryDisplay';

function App() {
  return <InventoryDisplay />;
}
```

## Props
This component does not accept any props.

## Notes
- Ensure backend API endpoint /api/v1/inventory/{itemId} is accessible.
- Axios is used for HTTP requests.
- Rate limiting interval is set to 5 seconds.
