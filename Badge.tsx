import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  /** Visual variant. "brand" matches the "1,240 credits available" pill. */
  variant?: 'brand';
}

/**
 * Pill-shaped badge.
 * Figma reference: node 31528:191169 (credits available pill).
 */
export default function Badge({ children, variant = 'brand' }: BadgeProps) {
  const variantStyles =
    variant === 'brand'
      ? {
          background: 'var(--color-overlay-brand-8)',
          color: 'var(--color-brand-primary)',
        }
      : {};

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--padding-4) var(--padding-12)',
        borderRadius: 'var(--container-corner-radius-1000)',
        fontFamily: 'var(--font-family-base)',
        fontWeight: 700,
        fontSize: 'var(--typescale-body-medium-size)',
        lineHeight: 'var(--typescale-body-medium-line-height)',
        letterSpacing: 'var(--typescale-body-medium-letter-spacing)',
        whiteSpace: 'nowrap',
        ...variantStyles,
      }}
    >
      {children}
    </span>
  );
}
