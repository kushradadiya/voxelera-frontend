import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { AppStateProvider } from './context/AppStateContext';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignUpPage } from './pages/auth/SignUpPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminWorkspacePage } from './pages/workspaces/AdminWorkspacePage';
import { BrandWorkspacePage } from './pages/workspaces/BrandWorkspacePage';
import { CustomerWorkspacePage } from './pages/workspaces/CustomerWorkspacePage';
import { InfluencerWorkspacePage } from './pages/workspaces/InfluencerWorkspacePage';

/**
 * Central route table separating full-screen auth pages from the main `AppShell`.
 */
export function AppRoutes() {
  return (
    <AppStateProvider>
      <Routes>
        {/* Auth Pages (Full-screen dark layout) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Main App Shell */}
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/brand" element={<BrandWorkspacePage />} />
          <Route path="/influencer" element={<InfluencerWorkspacePage />} />
          <Route path="/customer" element={<CustomerWorkspacePage />} />
          <Route path="/admin" element={<AdminWorkspacePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AppStateProvider>
  );
}

/**
 * Root application component wrapping routes in `BrowserRouter`.
 */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}
