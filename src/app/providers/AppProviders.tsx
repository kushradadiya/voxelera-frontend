import type { ReactNode } from 'react';
import { AppStateProvider } from '../../store/AppStateContext';

/**
 * Wraps the application with global providers (app state, toasts, and future query/theme providers).
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return <AppStateProvider>{children}</AppStateProvider>;
}
