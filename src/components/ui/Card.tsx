import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  children: ReactNode;
}

/**
 * Shared Card container implementing VOXELERA Design System Section 11
 * (Deep Purple surface, 12px radius, 20px padding, optional hover elevation).
 */
export function Card({ interactive = false, className = '', children, ...rest }: CardProps) {
  const classes = ['vx-card', interactive ? 'vx-card--interactive' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
