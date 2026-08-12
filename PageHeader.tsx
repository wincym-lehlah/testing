import type { Icon } from '@phosphor-icons/react';

interface PageHeaderProps {
  icon: Icon;
  title: string;
}

/**
 * Page header bar.
 * Figma reference: node 31528:191137 ("Header").
 */
export default function PageHeader({ icon: HeaderIcon, title }: PageHeaderProps) {
  return (
    <header
      style={{
        background: 'var(--color-surface-container-white)',
        borderBottom: 'var(--border-width-m) solid var(--border-color-light-grey)',
        boxShadow: 'var(--shadow-container-1)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-12)',
        height: 68,
        padding: '12px 24px',
        width: '100%',
      }}
    >
      <HeaderIcon size={24} weight="fill" color="var(--typography-color-primary)" />
      <p
        style={{
          fontFamily: 'var(--font-family-base)',
          fontWeight: 'var(--typescale-title-medium-weight)',
          fontSize: 'var(--typescale-title-medium-size)',
          lineHeight: 'var(--typescale-title-medium-line-height)',
          letterSpacing: 'var(--typescale-title-medium-letter-spacing)',
          color: 'var(--typography-color-primary)',
        }}
      >
        {title}
      </p>
    </header>
  );
}
