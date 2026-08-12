import type { ReactNode } from 'react';
import { CaretRight, type Icon } from '@phosphor-icons/react';
import Card from './Card';

interface SettingsListItemProps {
  icon: Icon;
  title: string;
  description: string;
  /** Optional right-aligned content rendered before the chevron, e.g. a Badge */
  trailing?: ReactNode;
  onClick?: () => void;
}

/**
 * Settings row — icon chip, title/description, optional trailing content, chevron.
 * Figma reference: node 31528:191162 and siblings (Credit Transaction History,
 * Company Profile, Roles and Permissions, Affiliate Integration, Privacy
 * Policy, Terms and Condition).
 */
export default function SettingsListItem({ icon: ItemIcon, title, description, trailing, onClick }: SettingsListItemProps) {
  return (
    <Card
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: 'var(--padding-20)',
      }}
    >
      <button
        onClick={onClick}
        style={{
          all: 'unset',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flex: 1,
          minWidth: 0,
          cursor: onClick ? 'pointer' : 'default',
        }}
      >
        <span
          style={{
            width: 54,
            height: 54,
            borderRadius: 'var(--corner-full)',
            background: 'var(--color-brand-tertiary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <ItemIcon size={24} color="var(--color-brand-primary)" />
        </span>

        <span style={{ display: 'flex', flexDirection: 'column', gap: 4, textAlign: 'left', minWidth: 0 }}>
          <span
            style={{
              fontWeight: 700,
              fontSize: 'var(--typescale-title-small-size)',
              lineHeight: 'var(--typescale-title-small-line-height)',
              color: 'var(--typography-color-primary)',
            }}
          >
            {title}
          </span>
          <span
            style={{
              fontWeight: 500,
              fontSize: 'var(--typescale-body-medium-size)',
              lineHeight: 'var(--typescale-body-medium-line-height)',
              color: 'var(--typography-color-grey-dark)',
            }}
          >
            {description}
          </span>
        </span>
      </button>

      {trailing}

      <CaretRight size={28} color="var(--typography-color-grey-dark)" />
    </Card>
  );
}
