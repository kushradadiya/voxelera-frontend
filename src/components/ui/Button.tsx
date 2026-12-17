import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  fullWidth?: boolean;
  children: ReactNode;
}

/**
 * Shared Button primitive implementing VOXELERA Design System Section 9
 * (Primary Electric Violet, Secondary Deep Purple + Lavender border, Ghost).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    'vx-btn',
    `vx-btn--${variant}`,
    `vx-btn--${size}`,
    fullWidth ? 'vx-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
