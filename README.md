# Luna · Settings

A React + TypeScript implementation of the Luna "Settings" screen from Figma:
https://www.figma.com/design/Et2Xt3lqFSU6SmLo4YDCmk/Luna-Design?node-id=31528-191134

## Stack

- React 18 + TypeScript
- Vite
- [@phosphor-icons/react](https://phosphoricons.com/) — matches the icon
  library referenced in the Figma component descriptions (MagnifyingGlass,
  PresentationChart, Gift, FunnelSimple, Gear, Scroll, CaretRight,
  BuildingOffice, LinkSimple, Lock, Files)
- Plain CSS custom properties for tokens — no CSS framework dependency, so it
  drops into any project

## Structure

```
src/
  styles/
    tokens.css          # Design tokens, 1:1 with Figma variable names
    global.css          # Base resets + font loading
  components/
    Avatar.tsx           # Initials avatar (placeholder for photo avatars)
    Badge.tsx             # Pill badge (e.g. "1,240 credits available")
    Button.tsx            # Secondary button
    Card.tsx               # Shadowed white container
    NavRail.tsx             # Left icon nav
    PageHeader.tsx           # Top page title bar
    ProfileSummaryCard.tsx    # Name/email/edit + info grid
    SettingsListItem.tsx       # Icon + title/description + chevron row
    index.ts                    # Barrel export
  pages/
    SettingsPage.tsx     # Assembles the screen from the components above
  App.tsx
  main.tsx
```

## Tokens

`src/styles/tokens.css` mirrors the Figma variable groups used on this
screen (`surface/*`, `color/*`, `border/*`, `typography/*`, `button/*`,
`corner/*`) as CSS custom properties, with the same fallback values Figma
returned. If your Luna Figma library values change, update this file to stay
in sync — the component files never hardcode colors, spacing, or type sizes;
they all reference these variables.

## Assets

The Figma MCP export returns temporary asset URLs that expire after ~7 days,
so none are committed here. Two spots use placeholders you'll want to swap:

- **Logo mark** in `NavRail.tsx` — currently a plain "L" monogram.
- **Profile photos** in `NavRail.tsx` and `Avatar` usages — currently
  initials-based avatars (`DR` for Divya Rao), which also matches the actual
  profile card design in Figma (node `31528:191141`, which itself uses
  initials, not a photo).

All other icons (settings gear, magnifying glass, gift, chevrons, etc.) are
rendered from `@phosphor-icons/react` rather than exported SVGs, since Luna's
component descriptions in Figma confirm this is the underlying icon set —
that's more durable for a committed codebase than temporary asset URLs.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
