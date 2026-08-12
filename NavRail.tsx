import {
  MagnifyingGlass,
  PresentationChart,
  Gift,
  FunnelSimple,
  GearSix,
  type Icon,
} from '@phosphor-icons/react';

export interface NavItem {
  label: string;
  icon: Icon;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Discovery', icon: MagnifyingGlass },
  { label: 'Analytics', icon: PresentationChart },
  { label: 'Gifting', icon: Gift },
  { label: 'Full Funnel', icon: FunnelSimple },
  { label: 'Settings', icon: GearSix, active: true },
];

/**
 * Left navigation rail.
 * Figma reference: node 31528:191135 ("Navbar").
 * Icon set: Phosphor Icons, matching the icon library referenced in the
 * Figma component descriptions (MagnifyingGlass, PresentationChart, Gift,
 * FunnelSimple, Gear/GearSix).
 */
export default function NavRail({ items = NAV_ITEMS }: { items?: NavItem[] }) {
  return (
    <nav
      style={{
        background: 'var(--color-surface-container-black)',
        boxShadow: 'var(--shadow-container-1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '100vh',
        width: 68,
        padding: 'var(--padding-20) var(--spacing-4)',
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-4)', width: '100%' }}>
        {/* Logo mark — replace with the real Luna brand mark asset */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--corner-full)',
            background: 'var(--color-brand-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 'var(--spacing-4)',
          }}
          aria-hidden="true"
        >
          <span style={{ color: 'var(--typography-color-white)', fontWeight: 700, fontSize: 16 }}>L</span>
        </div>
        <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.12)', marginBottom: 'var(--spacing-4)' }} />

        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
          {items.map(({ label, icon: ItemIcon, active }) => (
            <li key={label}>
              <button
                style={{
                  width: 60,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  padding: 4,
                  border: 'none',
                  background: 'transparent',
                  borderRadius: 8,
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    padding: 8,
                    borderRadius: 'var(--corner-xxs)',
                    background: active ? 'var(--color-overlay-brand-50)' : 'transparent',
                  }}
                >
                  <ItemIcon size={20} color="var(--typography-color-white)" weight={active ? 'fill' : 'regular'} />
                </span>
                <span
                  style={{
                    color: 'var(--typography-color-white)',
                    fontSize: 'var(--typescale-body-extra-small-size)',
                    lineHeight: 'var(--typescale-body-extra-small-line-height)',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Profile — replace with the signed-in user's photo */}
      <div style={{ padding: 8 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--corner-full)',
            background: 'var(--color-brand-tertiary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-hidden="true"
        >
          <span style={{ color: 'var(--color-brand-primary)', fontWeight: 700, fontSize: 13 }}>DR</span>
        </div>
      </div>
    </nav>
  );
}
