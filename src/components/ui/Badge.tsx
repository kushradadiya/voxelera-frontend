import type { ReactNode } from 'react';

type BadgeTone = 'primary' | 'success' | 'error' | 'neutral';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
}

const TONE_STYLES: Record<BadgeTone, { bg: string; color: string; border: string }> = {
  primary: {
    bg: 'rgba(139, 92, 246, 0.18)',
    color: 'var(--color-secondary)',
    border: 'rgba(139, 92, 246, 0.45)',
  },
  success: {
    bg: 'rgba(34, 197, 94, 0.16)',
    color: 'var(--color-success)',
    border: 'rgba(34, 197, 94, 0.4)',
  },
  error: {
    bg: 'rgba(239, 68, 68, 0.16)',
    color: 'var(--color-error)',
    border: 'rgba(239, 68, 68, 0.4)',
  },
  neutral: {
    bg: 'rgba(161, 161, 170, 0.14)',
    color: 'var(--text-secondary)',
    border: 'rgba(161, 161, 170, 0.3)',
  },
};

/**
 * Status/category pill badge using VOXELERA semantic palette tones.
 */
export function Badge({ tone = 'neutral', children }: BadgeProps) {
  const style = TONE_STYLES[tone];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '3px 10px',
        borderRadius: 'var(--radius-pill)',
        fontSize: 'var(--text-caption)',
        fontWeight: 600,
        backgroundColor: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}
