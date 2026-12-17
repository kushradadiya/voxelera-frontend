import { useContext } from 'react';
import { AppStateContext, type AppStateContextValue } from '../store/AppStateContext';

/**
 * Hook to access shared VOXELERA app state (search, cart, wishlist, notifications, toasts).
 */
export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
