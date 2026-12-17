import { useId, useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
  success?: boolean;
  hint?: string;
}

/**
 * Shared Input primitive implementing VOXELERA Design System Section 10,
 * including error/success border states and a password visibility toggle.
 */
export function Input({
  label,
  error,
  success = false,
  hint,
  type = 'text',
  id,
  className = '',
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const isPassword = type === 'password';
  const [showPassword, setShowPassword] = useState(false);

  const inputClasses = [
    'vx-field__input',
    isPassword ? 'vx-field__input--with-toggle' : '',
    error ? 'vx-field__input--error' : '',
    !error && success ? 'vx-field__input--success' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="vx-field">
      <label htmlFor={inputId} className="vx-field__label">
        {label}
      </label>
      <div className="vx-field__control">
        <input
          id={inputId}
          type={isPassword && showPassword ? 'text' : type}
          className={inputClasses}
          aria-invalid={Boolean(error)}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            className="vx-field__toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <span className="vx-field__error">{error}</span>}
      {!error && hint && <span className="vx-field__hint">{hint}</span>}
    </div>
  );
}
