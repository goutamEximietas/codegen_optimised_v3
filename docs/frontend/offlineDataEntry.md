# OfflineDataEntry Component

## Description
The OfflineDataEntry component allows users to enter order data while offline and syncs the data with the backend when online.

## Features
- Offline data entry with form validation
- Saves data locally using localForage
- Syncs data with backend API when network is available
- Displays sync status and error messages

## Usage
Import and use the component in your React application:

```jsx
import OfflineDataEntry from '../components/offlineDataEntry/OfflineDataEntry';

function App() {
  return <OfflineDataEntry />;
}
```

## Notes
- Requires localForage and Axios
- Sync logic retries failed requests and removes successful ones from local storage
