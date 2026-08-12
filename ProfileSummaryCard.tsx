import { PencilSimple } from '@phosphor-icons/react';
import Card from './Card';
import Avatar from './Avatar';
import Button from './Button';

interface ProfileField {
  label: string;
  value: string;
}

interface ProfileSummaryCardProps {
  name: string;
  email: string;
  initials: string;
  fields: ProfileField[];
  onEdit?: () => void;
}

/**
 * Profile summary card with an editable-details row.
 * Figma reference: node 31528:191139.
 */
export default function ProfileSummaryCard({ name, email, initials, fields, onEdit }: ProfileSummaryCardProps) {
  return (
    <Card style={{ padding: 'var(--padding-20)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-16)' }}>
      <div style={{ display: 'flex', gap: 'var(--spacing-16)', alignItems: 'flex-start' }}>
        <Avatar label={initials} size={97} />

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <p
            style={{
              fontWeight: 700,
              fontSize: 'var(--typescale-body-large-size)',
              lineHeight: 'var(--typescale-body-large-line-height)',
              letterSpacing: 'var(--typescale-body-large-letter-spacing)',
              color: 'var(--typography-color-primary)',
            }}
          >
            {name}
          </p>
          <p
            style={{
              fontWeight: 500,
              fontSize: 'var(--typescale-body-medium-size)',
              lineHeight: 'var(--typescale-body-medium-line-height)',
              color: 'var(--typography-color-secondary)',
            }}
          >
            {email}
          </p>
        </div>

        <Button variant="secondary" icon={<PencilSimple size={16} />} onClick={onEdit} style={{ width: 120 }}>
          Edit
        </Button>
      </div>

      <div style={{ width: '100%', height: 1, background: 'var(--border-color-grey)' }} />

      <div style={{ display: 'flex', width: '100%' }}>
        {fields.map((field) => (
          <div key={field.label} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <p
              style={{
                fontWeight: 500,
                fontSize: 'var(--typescale-body-medium-size)',
                lineHeight: 'var(--typescale-body-medium-line-height)',
                color: 'var(--typography-color-secondary)',
              }}
            >
              {field.label}
            </p>
            <p
              style={{
                fontWeight: 700,
                fontSize: 'var(--typescale-body-large-size)',
                lineHeight: 'var(--typescale-body-large-line-height)',
                letterSpacing: 'var(--typescale-body-large-letter-spacing)',
                color: 'var(--typography-color-primary)',
              }}
            >
              {field.value}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
