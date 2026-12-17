import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import './AuthLayout.css';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Shared full-screen dark auth layout with centered violet-accented card and VOXELERA logo.
 */
export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="vx-auth-page">
      <Link to={ROUTES.HOME} className="vx-auth-logo">
        <span className="vx-brand__mark">V</span>
        <span>VOXELERA</span>
      </Link>

      <section className="vx-auth-card" aria-label={title}>
        <div className="vx-auth-header">
          <h1 className="h-page">{title}</h1>
          <p className="text-supporting" style={{ margin: '8px 0 0' }}>
            {subtitle}
          </p>
        </div>
        {children}
        {footer && <div className="vx-auth-footer">{footer}</div>}
      </section>
    </div>
  );
}
