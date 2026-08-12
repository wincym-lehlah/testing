import type { CSSProperties, ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  style?: CSSProperties;
}

/**
 * White, rounded, drop-shadowed container used throughout Luna surfaces.
 * Maps to "Container Shadow 2" effect + surface/container tokens.
 */
export default function Card({ children, style }: CardProps) {
  return (
    <div
      style={{
        background: 'var(--color-surface-container-white)',
        borderRadius: 'var(--container-corner-radius-12)',
        boxShadow: 'var(--shadow-container-2)',
        width: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
