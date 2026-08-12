import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'secondary';
  icon?: ReactNode;
  children: ReactNode;
}

/**
 * Button — secondary variant.
 * Figma reference: node 31528:191146 ("Edit" button on the profile card).
 * Tokens map to the Figma "button/*" variable group.
 */
export default function Button({ variant = 'secondary', icon, children, style, ...rest }: ButtonProps) {
  const base =
    variant === 'secondary'
      ? {
          background: 'var(--button-secondary-fill)',
          border: 'var(--button-border-width) solid var(--button-secondary-border)',
          color: 'var(--button-secondary-text)',
        }
      : {};

  return (
    <button
      {...rest}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--button-spacing-default)',
        padding: 'var(--button-padding-y-medium) var(--button-padding-x-medium)',
        borderRadius: 'var(--button-corner-radius-default)',
        fontFamily: 'var(--font-family-base)',
        fontWeight: 600,
        fontSize: 'var(--typescale-body-medium-size)',
        lineHeight: 'var(--typescale-body-medium-line-height)',
        ...base,
        ...style,
      }}
    >
      {icon}
      {children}
    </button>
  );
}
