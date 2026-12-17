const DEFAULT_API_BASE_URL = 'http://localhost:8000/api/v1';

/**
 * Resolves the backend API base URL from `VITE_API_BASE_URL` (trailing slashes stripped),
 * falling back to the local development default when unset.
 */
export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  return (configured && configured.length > 0 ? configured : DEFAULT_API_BASE_URL).replace(
    /\/+$/,
    '',
  );
}

/** Current runtime environment label (`local`, `staging`, `production`). */
export const APP_ENV = import.meta.env.VITE_APP_ENV?.trim() || 'local';
