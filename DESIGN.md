# Design Brief: Atlas Premium Travel Tracker

## Purpose & Context
Premium travel tracker for curating and visualizing global exploration. Users track visited/lived/wishlist countries and US states with 3D globe and map interfaces. Emotional tone: exploratory, refined, trustworthy.

## Visual Direction
Dark mode only. Refined, restrained. Slate backgrounds (L 0.08–0.2) with precise accent colors. Minimal decoration; information hierarchy and clarity dominate. The 3D globe and maps are focal points; UI supports without competing.

## Color Palette

| Role | OKLCH | Use |
|------|-------|-----|
| Primary | 0.65 0.19 257 (blue) | Navigation active, "visited" status, CTAs |
| Accent | 0.62 0.22 40 (orange) | "Lived" status, warmth, achievements |
| Success | 0.65 0.18 128 (green) | "Wishlist" status, growth, aspirations |
| Background | 0.08 0.01 0 (near-black) | Main surface |
| Card | 0.12 0.01 0 (charcoal) | Elevated content blocks |
| Border | 0.2 0.01 0 (slate-800) | Subtle dividers, subtle hierarchy |
| Text | 0.92 0.01 0 (off-white) | Primary body text |
| Muted | 0.6 0.01 0 (slate-400) | Secondary text, disabled states |

## Typography

| Level | Font | Size | Weight |
|-------|------|------|--------|
| Display (H1) | Fraunces | 32–42px | 700–900 |
| Heading (H2) | Fraunces | 24–28px | 700 |
| Subhead | General Sans | 16–18px | 600 |
| Body | General Sans | 14–16px | 400 |
| Caption/Data | JetBrains Mono | 12–13px | 400 |

## Structural Zones

| Zone | Background | Border | Radius | Purpose |
|------|------------|--------|--------|---------|
| Navigation | card (0.12) | border | lg (10px) | Top nav with active state (blue) |
| Hero/Stats | card (0.12) | border | lg | Milestone cards, stat displays |
| Content | background (0.08) | none | — | Main scrollable area |
| Modals | card (0.12) | border | lg | Country/state detail panels |
| Badges | accent with opacity | none | sm (6px) | Inline status (visited/lived/wishlist) |

## Shape Language
- Border radius: 10px (lg, cards), 6px (sm, badges), 0px (icons, map elements)
- Shadows: subtle (cards), elevated (modals)
- Spacing: 4px grid; dense on explore page, generous on home

## Component Patterns
- **Stat Cards**: Border top, icon left, title + value right, no gradient
- **Status Badges**: Inline, 3 colors (blue/orange/green), 2px height indicator
- **Buttons**: Solid on primary, outline on secondary; hover scale 0.98
- **Forms**: Inline editing preferred; input borders on focus only
- **Lists**: Bordered cards with left accent stripe (blue for primary action)

## Motion & Animation
- Fade-in: 300ms ease-out (content load)
- Scale-in: 200ms ease-out (modals)
- Slide-up: 300ms ease-out (cards on scroll)
- Transitions: smooth cubic-bezier(0.4, 0, 0.2, 1) on interactive elements

## Signature Detail
Blue accent line on left of stat cards when status is active (visited/lived/wishlist). Reinforces the "stripe" aesthetic and creates visual connection across dashboard.

## Constraints
- No full-page gradients; no neon/glow effects
- Use border + shadow hierarchy; never rely on opacity alone for depth
- Accent colors used sparingly: active states, status badges, focus rings
- Typography locked to 2 font families; respect weight hierarchy
- Dark mode only; no light theme variant
