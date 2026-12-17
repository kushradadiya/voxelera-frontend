import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info';
}

interface AppStateContextValue {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartIds: string[];
  addToCart: (productId: string, productName: string) => void;
  wishlistIds: string[];
  toggleWishlist: (id: string, label: string) => void;
  notifications: NotificationItem[];
  unreadCount: number;
  markAllRead: () => void;
  showToast: (text: string, tone?: 'success' | 'info') => void;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    title: 'Welcome to VOXELERA Sprint 0 Frontend Foundation',
    time: 'Just now',
    read: false,
  },
  {
    id: 'n-2',
    title: 'Live Drop: Winter Streetwear Drop is live now',
    time: '5m ago',
    read: false,
  },
];

const AppStateContext = createContext<AppStateContextValue | null>(null);

/**
 * Provides interactive client-side state (search, cart, wishlist, notifications,
 * and toast feedback) across all VOXELERA routes until backend APIs are connected.
 */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  /** Displays a temporary toast banner in the bottom-right corner. */
  const showToast = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  /** Adds a product to the preview cart and triggers confirmation feedback. */
  const addToCart = useCallback(
    (productId: string, productName: string) => {
      setCartIds((prev) => [...prev, productId]);
      showToast(`Added "${productName}" to cart`, 'success');
    },
    [showToast],
  );

  /** Toggles an item in the user's wishlist. */
  const toggleWishlist = useCallback(
    (id: string, label: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? `Removed "${label}" from wishlist` : `Saved "${label}" to wishlist`, 'info');
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [showToast],
  );

  /** Marks all in-app notifications as read. */
  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      searchQuery,
      setSearchQuery,
      cartIds,
      addToCart,
      wishlistIds,
      toggleWishlist,
      notifications,
      unreadCount,
      markAllRead,
      showToast,
    }),
    [
      searchQuery,
      cartIds,
      addToCart,
      wishlistIds,
      toggleWishlist,
      notifications,
      unreadCount,
      markAllRead,
      showToast,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}

      {/* Global Toast Stack */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          style={{
            position: 'fixed',
            right: '20px',
            bottom: '80px',
            zIndex: 60,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            maxWidth: '340px',
          }}
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                border:
                  toast.tone === 'success'
                    ? '1px solid rgba(34, 197, 94, 0.5)'
                    : '1px solid var(--border-card-hover)',
                borderRadius: 'var(--radius-card)',
                padding: '12px 14px',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: 'var(--text-supporting)',
                color: 'var(--text-primary)',
              }}
            >
              {toast.tone === 'success' ? (
                <CheckCircle2 size={18} color="var(--color-success)" style={{ flexShrink: 0 }} />
              ) : (
                <Info size={18} color="var(--color-secondary)" style={{ flexShrink: 0 }} />
              )}
              <span style={{ flex: 1 }}>{toast.text}</span>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setToasts((prev) => prev.filter((item) => item.id !== toast.id))}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: 2,
                  display: 'inline-flex',
                }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </AppStateContext.Provider>
  );
}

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
