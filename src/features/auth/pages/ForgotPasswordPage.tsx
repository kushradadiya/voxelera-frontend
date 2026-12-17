import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { validateEmail } from '../../../utils/validation';

/**
 * Forgot Password Page (UI/UX Design System Section 6) for requesting reset instructions.
 */
export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  /** Validates registered email and displays generic confirmation message. */
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const emailError = validateEmail(email);
    setError(emailError);
    if (emailError) return;
    setSubmitted(true);
  }

  return (
    <AuthLayout
      title="Forgot Your Password?"
      subtitle="Enter your registered email address to receive password reset instructions."
      footer={<Link to="/login">Back to Login</Link>}
    >
      {submitted ? (
        <div
          role="status"
          style={{
            backgroundColor: 'rgba(34, 197, 94, 0.12)',
            border: '1px solid rgba(34, 197, 94, 0.4)',
            borderRadius: 'var(--radius-card)',
            padding: 'var(--space-4)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 'var(--space-2)',
          }}
        >
          <CheckCircle2 size={20} color="var(--color-success)" style={{ flexShrink: 0, marginTop: 2 }} />
          <p style={{ margin: 0, fontSize: 'var(--text-supporting)', color: 'var(--text-primary)' }}>
            Password reset instructions have been sent if your account exists.
          </p>
        </div>
      ) : (
        <form className="vx-auth-form" onSubmit={handleSubmit} noValidate>
          <Input
            label="Registered Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
            autoComplete="email"
          />

          <Button type="submit" fullWidth>
            Send Reset Link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
