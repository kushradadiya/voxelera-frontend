import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';

interface LoadingStateProps {
  message?: string;
}

/**
 * Standard loading spinner state for async views and route transitions.
 */
export function LoadingState({ message = 'Loading workspace...' }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-4)',
        padding: 'var(--space-12) var(--space-4)',
        color: 'var(--text-secondary)',
      }}
    >
      <Loader2
        size={32}
        color="var(--color-primary)"
        style={{ animation: 'voxelera-spin 1s linear infinite' }}
      />
      <span>{message}</span>
      <style>{`@keyframes voxelera-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

/**
 * Standard error banner with optional retry callback for failed API requests.
 */
export function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this section. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid rgba(239, 68, 68, 0.45)',
        borderRadius: 'var(--radius-card)',
        padding: 'var(--space-6)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 'var(--space-4)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <AlertCircle size={20} color="var(--color-error)" />
        <h3 className="h-section" style={{ fontSize: '1.125rem' }}>
          {title}
        </h3>
      </div>
      <p className="text-supporting" style={{ margin: 0 }}>
        {message}
      </p>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
}

/**
 * Standard empty-state placeholder when a list or filter returns no items.
 */
export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px dashed var(--border-card)',
        borderRadius: 'var(--radius-card)',
        padding: 'var(--space-8)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-2)',
      }}
    >
      <Inbox size={28} color="var(--text-secondary)" />
      <h3 className="h-section" style={{ fontSize: '1.0625rem' }}>
        {title}
      </h3>
      <p className="text-supporting" style={{ margin: 0, maxWidth: '420px' }}>
        {description}
      </p>
    </div>
  );
}
