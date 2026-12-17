/**
 * Validates an email address format; returns an error message or `null` if valid.
 */
export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Email address is required.';
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(trimmed)) return 'Enter a valid email address.';
  return null;
}

/**
 * Ensures a text field is non-empty after trimming whitespace.
 */
export function validateRequired(value: string, label: string): string | null {
  if (!value.trim()) return `${label} is required.`;
  return null;
}

/**
 * Validates password presence and minimum length (8 characters).
 */
export function validatePassword(password: string): string | null {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  return null;
}

/**
 * Confirms that the confirmation input matches the primary password.
 */
export function validatePasswordMatch(password: string, confirm: string): string | null {
  if (!confirm) return 'Please confirm your password.';
  if (password !== confirm) return 'Passwords do not match.';
  return null;
}

/**
 * Validates a mobile number by stripping non-digits and checking length (7–15 digits).
 */
export function validatePhone(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return 'Mobile number is required.';
  if (digits.length < 7 || digits.length > 15) return 'Enter a valid mobile number.';
  return null;
}
