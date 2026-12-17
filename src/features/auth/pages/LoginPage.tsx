import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { validateEmail, validateRequired } from '../../../utils/validation';

/**
 * Login Page (UI/UX Design System Section 4) with email/password validation and Google option.
 */
export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string | null; password?: string | null }>({});

  /** Validates login credentials client-side before calling the auth API. */
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = {
      email: validateEmail(email),
      password: validateRequired(password, 'Password'),
    };
    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) return;

    // Auth API call will connect here once Backend identity contract is finalized.
    navigate('/');
  }

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Continue your journey with VOXELERA."
      footer={
        <>
          Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
        </>
      }
    >
      <form className="vx-auth-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 'var(--text-supporting)',
          }}
        >
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ accentColor: 'var(--color-primary)' }}
            />
            <span className="text-supporting">Remember Me</span>
          </label>
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <Button type="submit" fullWidth>
          Login
        </Button>

        <div className="vx-auth-divider">OR</div>

        <Button type="button" variant="secondary" fullWidth onClick={() => navigate('/')}>
          Continue with Google
        </Button>
      </form>
    </AuthLayout>
  );
}
