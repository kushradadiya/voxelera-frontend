import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { AuthLayout } from '../../../layouts/AuthLayout';
import {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  validatePhone,
  validateRequired,
} from '../../../utils/validation';

/**
 * Sign Up Page (UI/UX Design System Section 5) with country code, mobile, password match, and terms check.
 */
export function SignUpPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [termsError, setTermsError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  /** Validates all registration fields and Terms acceptance before submitting. */
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = {
      fullName: validateRequired(fullName, 'Full Name'),
      mobile: validatePhone(mobile),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validatePasswordMatch(password, confirmPassword),
    };
    setErrors(nextErrors);
    setTermsError(acceptedTerms ? null : 'You must accept the Terms & Conditions and Privacy Policy.');

    if (Object.values(nextErrors).some(Boolean) || !acceptedTerms) return;

    navigate('/login');
  }

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join VOXELERA and explore a new world of live commerce."
      footer={
        <>
          Already have an account? <Link to="/login">Login</Link>
        </>
      }
    >
      <form className="vx-auth-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          autoComplete="name"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '104px 1fr', gap: 'var(--space-2)' }}>
          <div className="vx-field">
            <label htmlFor="country-code" className="vx-field__label">
              Code
            </label>
            <select
              id="country-code"
              className="vx-field__input"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            >
              <option value="+91">+91 (IN)</option>
              <option value="+1">+1 (US)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+971">+971 (AE)</option>
            </select>
          </div>

          <Input
            label="Mobile Number"
            type="tel"
            placeholder="9876543210"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            error={errors.mobile}
            autoComplete="tel-national"
          />
        </div>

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
          placeholder="Minimum 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="new-password"
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <div>
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              style={{ accentColor: 'var(--color-primary)', marginTop: '4px' }}
            />
            <span className="text-supporting">
              I agree to the <a href="#terms">Terms &amp; Conditions</a> and{' '}
              <a href="#privacy">Privacy Policy</a>.
            </span>
          </label>
          {termsError && (
            <div className="vx-field__error" style={{ marginTop: '4px' }}>
              {termsError}
            </div>
          )}
        </div>

        <Button type="submit" fullWidth>
          Create Account
        </Button>
      </form>
    </AuthLayout>
  );
}
