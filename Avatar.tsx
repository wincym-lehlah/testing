import type { CSSProperties } from 'react';

interface AvatarProps {
  /** Initials or short label shown inside the avatar circle */
  label: string;
  size?: number;
  /** Background color token — defaults to the neutral grey used for the profile card */
  background?: string;
}

/**
 * Circular initials avatar.
 * Figma reference: node 31528:191141 (profile summary avatar).
 * Photo avatars in the source design (e.g. the top-nav profile image) are
 * intentionally not bundled here — swap in a real <img> once you have an
 * asset pipeline, using this component as the fallback state.
 */
export default function Avatar({ label, size = 54, background = 'var(--border-color-grey)' }: AvatarProps) {
  const style: CSSProperties = {
    width: size,
    height: size,
    borderRadius: 'var(--corner-full)',
    background,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    overflow: 'hidden',
  };

  return (
    <div style={style} aria-hidden="true">
      <span
        style={{
          fontFamily: 'var(--font-family-base)',
          fontWeight: 600,
          fontSize: 'var(--typescale-body-large-size)',
          letterSpacing: 'var(--typescale-body-large-letter-spacing)',
          color: 'var(--typography-color-primary)',
        }}
      >
        {label}
      </span>
    </div>
  );
}
