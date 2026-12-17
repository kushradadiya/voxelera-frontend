import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from './App';

describe('VOXELERA Frontend Foundation', () => {
  it('renders the Home Screen with VOXELERA hero', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByText('Discover. Watch. Shop.')).toBeInTheDocument();
    expect(screen.getByText('Live Now')).toBeInTheDocument();
    expect(screen.getByText('Trending Products')).toBeInTheDocument();
  });

  it('renders all 4 role workspace routes', () => {
    const routes: Array<[string, string]> = [
      ['/brand', 'Brand Workspace'],
      ['/influencer', 'Influencer / Creator Workspace'],
      ['/customer', 'Customer Explore & Live Commerce'],
      ['/admin', 'Super Admin & Operations'],
    ];

    for (const [path, heading] of routes) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>,
      );
      expect(screen.getByText(heading)).toBeInTheDocument();
      unmount();
    }
  });

  it('renders Login, Sign Up, Forgot Password, and 404 routes', () => {
    const routes: Array<[string, string]> = [
      ['/login', 'Welcome Back'],
      ['/signup', 'Create Your Account'],
      ['/forgot-password', 'Forgot Your Password?'],
      ['/unknown-route', 'Page Not Found'],
    ];

    for (const [path, heading] of routes) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>,
      );
      expect(screen.getByText(heading)).toBeInTheDocument();
      unmount();
    }
  });
});
