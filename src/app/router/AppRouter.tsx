import { Route, Routes } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { AdminWorkspacePage } from '../../features/admin';
import { ForgotPasswordPage, LoginPage, SignUpPage } from '../../features/auth';
import { BrandWorkspacePage } from '../../features/brand';
import { CustomerWorkspacePage } from '../../features/customer';
import { HomePage, NotFoundPage } from '../../features/home';
import { InfluencerWorkspacePage } from '../../features/influencer';
import { ProfilePage } from '../../features/profile';
import { MainLayout } from '../../layouts/MainLayout';
import { AppProviders } from '../providers/AppProviders';

/**
 * Central route table separating full-screen auth pages from the main `MainLayout` shell.
 */
export function AppRoutes() {
  return (
    <AppProviders>
      <Routes>
        {/* Auth Pages (Full-screen dark layout) */}
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.SIGNUP} element={<SignUpPage />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />

        {/* Main App Shell */}
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.BRAND} element={<BrandWorkspacePage />} />
          <Route path={ROUTES.INFLUENCER} element={<InfluencerWorkspacePage />} />
          <Route path={ROUTES.CUSTOMER} element={<CustomerWorkspacePage />} />
          <Route path={ROUTES.ADMIN} element={<AdminWorkspacePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AppProviders>
  );
}
