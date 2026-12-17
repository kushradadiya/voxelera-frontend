import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router/AppRouter';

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
