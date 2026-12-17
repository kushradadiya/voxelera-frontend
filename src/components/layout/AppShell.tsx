import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Bell,
  Compass,
  Heart,
  Home,
  LayoutGrid,
  Megaphone,
  Search,
  ShieldCheck,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import './AppShell.css';

const PRIMARY_NAV = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/customer', label: 'Explore', icon: Compass },
  { to: '/customer?tab=live', label: 'Live', icon: Video },
  { to: '/customer?tab=categories', label: 'Categories', icon: LayoutGrid },
];

const ROLE_WORKSPACES = [
  { to: '/brand', label: 'Brand Portal', icon: Megaphone },
  { to: '/influencer', label: 'Influencer Portal', icon: Sparkles },
  { to: '/customer', label: 'Customer / Audience', icon: ShoppingBagIcon },
  { to: '/admin', label: 'Super Admin', icon: ShieldCheck },
];

function ShoppingBagIcon({ size = 18 }: { size?: number }) {
  return <Heart size={size} />;
}

/**
 * Main responsive application shell (VOXELERA Design System Sections 7 & 13):
 * renders Top Navigation, Desktop/Tablet Sidebar, main route outlet, and Mobile Bottom Nav.
 */
export function AppShell() {
  const location = useLocation();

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
          />
        </div>

        <div className="vx-topbar__actions">
          <NavLink to="/login" className="vx-nav-link" style={{ padding: '8px 12px' }}>
            Login
          </NavLink>
          <button type="button" className="vx-icon-btn" aria-label="Notifications">
            <Bell size={18} />
          </button>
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
          className={({ isActive }) =>
            `vx-bottom-nav__item ${isActive ? 'vx-bottom-nav__item--active' : ''}`
          }
        >
          <Compass size={18} />
          <span>Explore</span>
        </NavLink>
        <NavLink to="/customer?tab=live" className="vx-bottom-nav__item">
          <Video size={18} />
          <span>Live</span>
        </NavLink>
        <NavLink to="/brand" className="vx-bottom-nav__item">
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
