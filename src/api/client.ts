import type { ApiErrorPayload } from '../types/domain';

const DEFAULT_API_BASE_URL = 'http://localhost:8000/api/v1';

/**
 * Resolves the backend API base URL from `VITE_API_BASE_URL` (with trailing slashes stripped),
 * falling back to the local development default when unset.
 */
export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim();
  return (configured && configured.length > 0 ? configured : DEFAULT_API_BASE_URL).replace(
    /\/+$/,
    '',
  );
}

/**
 * Normalized error thrown by `apiRequest` for HTTP, timeout, and network failures.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly details?: Record<string, string[]>;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = 'ApiError';
    this.status = payload.status;
    this.code = payload.code;
    this.details = payload.details;
  }
}

/**
 * Request configuration extending Fetch's `RequestInit` with JSON `body` and `timeoutMs`.
 */
export interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  timeoutMs?: number;
}

/**
 * Reusable API client wrapper aligned with VOXELERA backend conventions.
 * Request/response schemas will be finalized with Backend in the shared API contract.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, timeoutMs = 15000, ...rest } = options;

  // Set up an AbortController so slow requests fail predictably after `timeoutMs`.
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${getApiBaseUrl()}${normalizedPath}`;

  try {
    // 1. Execute HTTP request with JSON defaults when a body is provided.
    const response = await fetch(url, {
      ...rest,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    // 2. Parse JSON or plain-text response body safely.
    const contentType = response.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    const payload = isJson ? await response.json().catch(() => null) : await response.text();

    // 3. Normalize non-2xx responses into a structured `ApiError`.
    if (!response.ok) {
      const errorObj = (typeof payload === 'object' && payload !== null ? payload : {}) as Record<
        string,
        unknown
      >;
      throw new ApiError({
        status: response.status,
        code: typeof errorObj.code === 'string' ? errorObj.code : undefined,
        message:
          typeof errorObj.message === 'string'
            ? errorObj.message
            : `Request failed with status ${response.status}`,
        details:
          typeof errorObj.details === 'object' && errorObj.details !== null
            ? (errorObj.details as Record<string, string[]>)
            : undefined,
      });
    }

    return payload as T;
  } catch (err) {
    // 4. Normalize timeout and offline/network errors into `ApiError`.
    if (err instanceof ApiError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError({
        status: 408,
        code: 'REQUEST_TIMEOUT',
        message: 'The request timed out. Please try again.',
      });
    }
    throw new ApiError({
      status: 0,
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the server. Check your connection or API base URL.',
    });
  } finally {
    window.clearTimeout(timer);
  }
}

/** Health-check response returned by the backend `/health` endpoint. */
export interface HealthResponse {
  status: string;
  version?: string;
}

/**
 * Verifies backend API connectivity using the shared `/health` endpoint.
 */
export function checkApiHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/health', { method: 'GET' });
}
