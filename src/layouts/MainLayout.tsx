import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Compass,
  Heart,
  Home,
  LayoutGrid,
  Megaphone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState';
import { ROUTES } from '../constants/routes';
import './MainLayout.css';

const PRIMARY_NAV = [
  { to: ROUTES.HOME, label: 'Home', icon: Home },
  { to: ROUTES.CUSTOMER, label: 'Explore', icon: Compass },
  { to: `${ROUTES.CUSTOMER}?tab=live`, label: 'Live', icon: Video },
  { to: `${ROUTES.CUSTOMER}?tab=categories`, label: 'Categories', icon: LayoutGrid },
];

const ROLE_WORKSPACES = [
  { to: ROUTES.BRAND, label: 'Brand Portal', icon: Megaphone },
  { to: ROUTES.INFLUENCER, label: 'Influencer Portal', icon: Sparkles },
  { to: ROUTES.CUSTOMER, label: 'Customer / Audience', icon: ShoppingBag },
  { to: ROUTES.ADMIN, label: 'Super Admin', icon: ShieldCheck },
];

/**
 * Main responsive application shell (VOXELERA Design System Sections 7 & 13):
 * renders Top Navigation (with live search, cart badge, and notifications popover),
 * Desktop/Tablet Sidebar, main route outlet, and Mobile Bottom Nav.
 */
export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, cartIds, notifications, unreadCount, markAllRead, showToast } =
    useAppState();
  const [notifOpen, setNotifOpen] = useState(false);

  /** Updates the search query and navigates to Home if currently on another workspace. */
  function handleSearchChange(value: string) {
    setSearchQuery(value);
    if (location.pathname !== '/' && value.trim().length > 0) {
      navigate('/');
    }
  }

  return (
    <div className="vx-shell">
      {/* Top Navigation Bar */}
      <header className="vx-topbar">
        <NavLink to="/" className="vx-brand" aria-label="VOXELERA Home">
          <span className="vx-brand__mark">V</span>
          <span>VOXELERA</span>
        </NavLink>

        <div className="vx-search">
          <Search size={16} className="vx-search__icon" />
          <input
            type="search"
            className="vx-search__input"
            placeholder="Search live streams, creators, products..."
            aria-label="Search VOXELERA"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>

        <div className="vx-topbar__actions" style={{ position: 'relative' }}>
          <NavLink to="/login" className="vx-nav-link" style={{ padding: '8px 12px' }}>
            Login
          </NavLink>

          <button
            type="button"
            className="vx-icon-btn"
            aria-label="Shopping Cart"
            onClick={() =>
              showToast(
                cartIds.length > 0
                  ? `${cartIds.length} item(s) in cart — checkout hand-off ready in Phase 3.`
                  : 'Your cart is empty.',
                'info',
              )
            }
            style={{ position: 'relative' }}
          >
            <ShoppingBag size={18} />
            {cartIds.length > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  minWidth: 16,
                  height: 16,
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-primary)',
                  color: 'var(--text-primary)',
                  fontSize: '10px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                {cartIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            className="vx-icon-btn"
            aria-label="Notifications"
            aria-expanded={notifOpen}
            onClick={() => setNotifOpen((prev) => !prev)}
            style={{ position: 'relative' }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  right: 7,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-error)',
                }}
              />
            )}
          </button>

          {/* In-app Notifications Dropdown */}
          {notifOpen && (
            <div
              role="region"
              aria-label="Notifications panel"
              style={{
                position: 'absolute',
                top: '52px',
                right: 0,
                width: '300px',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-card)',
                borderRadius: 'var(--radius-card)',
                boxShadow: 'var(--shadow-card)',
                padding: 'var(--space-4)',
                zIndex: 50,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 'var(--text-supporting)' }}>Notifications</strong>
                <button
                  type="button"
                  onClick={markAllRead}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-secondary)',
                    fontSize: 'var(--text-caption)',
                    cursor: 'pointer',
                  }}
                >
                  Mark all read
                </button>
              </div>
              {notifications.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-input)',
                    backgroundColor: item.read ? 'transparent' : 'rgba(139, 92, 246, 0.12)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: 'var(--text-caption)', fontWeight: 500 }}>{item.title}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
          )}

          <NavLink to="/profile" className="vx-avatar-link" aria-label="User Profile">
            <span className="vx-avatar-circle">KR</span>
            <span>Profile</span>
          </NavLink>
        </div>
      </header>

      <div className="vx-body">
        {/* Desktop & Tablet Sidebar Navigation */}
        <aside className="vx-sidebar" aria-label="Sidebar navigation">
          <nav className="vx-nav-group">
            <span className="vx-nav-group__title">Discover</span>
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname + location.search === item.to;
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={`vx-nav-link ${isActive ? 'vx-nav-link--active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <nav className="vx-nav-group">
            <span className="vx-nav-group__title">Role Workspaces</span>
            {ROLE_WORKSPACES.map((role) => {
              const Icon = role.icon;
              return (
                <NavLink
                  key={role.to}
                  to={role.to}
                  className={({ isActive }) =>
                    `vx-nav-link ${isActive ? 'vx-nav-link--active' : ''}`
                  }
                >
                  <Icon size={18} />
                  <span>{role.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <nav className="vx-nav-group">
            <span className="vx-nav-group__title">Account</span>
            <NavLink
              to="/profile"
              className={({ isActive }) => `vx-nav-link ${isActive ? 'vx-nav-link--active' : ''}`}
            >
              <User size={18} />
              <span>User Profile</span>
            </NavLink>
          </nav>
        </aside>

        {/* Active Route Content */}
        <main className="vx-main">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation (Section 7 & 13) */}
      <nav className="vx-bottom-nav" aria-label="Mobile navigation">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `vx-bottom-nav__item ${isActive ? 'vx-bottom-nav__item--active' : ''}`
          }
        >
          <Home size={18} />
          <span>Home</span>
        </NavLink>
        <NavLink
          to="/customer"
          className={`vx-bottom-nav__item ${
            location.pathname === '/customer' && !location.search ? 'vx-bottom-nav__item--active' : ''
          }`}
        >
          <Compass size={18} />
          <span>Explore</span>
        </NavLink>
        <NavLink
          to="/customer?tab=live"
          className={`vx-bottom-nav__item ${
            location.search.includes('tab=live') ? 'vx-bottom-nav__item--active' : ''
          }`}
        >
          <Video size={18} />
          <span>Live</span>
        </NavLink>
        <NavLink
          to="/customer?tab=saved"
          className={`vx-bottom-nav__item ${
            location.search.includes('tab=saved') ? 'vx-bottom-nav__item--active' : ''
          }`}
        >
          <Heart size={18} />
          <span>Wishlist</span>
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `vx-bottom-nav__item ${isActive ? 'vx-bottom-nav__item--active' : ''}`
          }
        >
          <User size={18} />
          <span>Profile</span>
        </NavLink>
      </nav>
    </div>
  );
}
