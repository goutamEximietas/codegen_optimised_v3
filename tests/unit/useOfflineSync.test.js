import { renderHook, act } from '@testing-library/react-hooks';
import useOfflineSync from '../../src/hooks/useOfflineSync';

const mockSyncFunction = jest.fn(async (data) => data);
const mockConflictResolver = jest.fn((local, server) => local);

describe('useOfflineSync', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  test('initializes with null data if no localStorage', () => {
    const { result } = renderHook(() => useOfflineSync('testKey', mockSyncFunction, mockConflictResolver));
    expect(result.current.data).toBeNull();
  });

  test('sets and persists data', () => {
    const { result } = renderHook(() => useOfflineSync('testKey', mockSyncFunction, mockConflictResolver));
    act(() => {
      result.current.setData({ foo: 'bar' });
    });
    expect(result.current.data).toEqual({ foo: 'bar' });
    expect(JSON.parse(localStorage.getItem('testKey'))).toEqual({ foo: 'bar' });
  });

  test('successful sync updates data and status', async () => {
    mockSyncFunction.mockResolvedValue({ synced: true });
    mockConflictResolver.mockImplementation((local, server) => server);

    const { result, waitForNextUpdate } = renderHook(() => useOfflineSync('testKey', mockSyncFunction, mockConflictResolver));
    act(() => {
      result.current.setData({ foo: 'bar' });
    });

    await act(async () => {
      await result.current.triggerSync();
    });

    expect(mockSyncFunction).toHaveBeenCalledWith({ foo: 'bar' });
    expect(mockConflictResolver).toHaveBeenCalledWith({ foo: 'bar' }, { synced: true });
    expect(result.current.data).toEqual({ synced: true });
    expect(result.current.syncStatus).toBe('success');
    expect(result.current.error).toBeNull();
  });

  test('sync failure sets error and status', async () => {
    mockSyncFunction.mockRejectedValue(new Error('Sync error'));

    const { result } = renderHook(() => useOfflineSync('testKey', mockSyncFunction, mockConflictResolver));
    act(() => {
      result.current.setData({ foo: 'bar' });
    });

    await act(async () => {
      await result.current.triggerSync();
    });

    expect(result.current.syncStatus).toBe('error');
    expect(result.current.error).toBe('Sync error');
  });
});
