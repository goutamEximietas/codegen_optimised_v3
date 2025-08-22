import { useEffect, useState, useCallback } from 'react';

/**
 * useOfflineSync Hook
 *
 * Provides offline data storage and synchronization logic with conflict resolution.
 * Uses localStorage for simplicity; can be replaced with IndexedDB for production.
 *
 * Parameters:
 * - key: string - storage key for offline data
 * - syncFunction: async function to sync data with backend
 * - conflictResolver: function to resolve conflicts between local and server data
 *
 * Returns:
 * - data: locally stored data
 * - setData: function to update local data
 * - syncStatus: status of sync ('idle', 'syncing', 'success', 'error')
 * - error: error message if sync fails
 * - triggerSync: function to manually trigger sync
 */

const useOfflineSync = (key, syncFunction, conflictResolver) => {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      console.error('Failed to parse localStorage data', e);
      return null;
    }
  });

  const [syncStatus, setSyncStatus] = useState('idle');
  const [error, setError] = useState(null);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    try {
      if (data === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(data));
      }
    } catch (e) {
      console.error('Failed to save data to localStorage', e);
    }
  }, [data, key]);

  // Sync function
  const triggerSync = useCallback(async () => {
    if (!data) return;
    setSyncStatus('syncing');
    setError(null);
    try {
      const serverData = await syncFunction(data);
      // Resolve conflicts
      const resolvedData = conflictResolver ? conflictResolver(data, serverData) : serverData;
      setData(resolvedData);
      setSyncStatus('success');
    } catch (e) {
      setError(e.message || 'Sync failed');
      setSyncStatus('error');
    }
  }, [data, syncFunction, conflictResolver]);

  return { data, setData, syncStatus, error, triggerSync };
};

export default useOfflineSync;
