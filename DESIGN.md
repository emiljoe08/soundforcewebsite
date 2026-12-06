# Design System: SoundForce Audios

## Visual World

Deep espresso-obsidian automotive audio studio inspired by Muno Music (`#0D0706` / `#170E0C`) with burnt-vermilion accents (`#D94E1F` / `#E85222`), warm cream ink (`#F7EAE2`), translucent glassmorphic feature cards, flanking discipline callouts, and an interactive 5-discipline upgrade configurator.

## Color Tokens

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0D0706` | Deep espresso-obsidian page ground |
| `--surface` | `#170E0C` | Elevated cards, panels, tier tables, mobile drawer |
| `--surface-elevated` | `rgba(26, 15, 12, 0.84)` | Translucent glassmorphic hero cards |
| `--surface-muted` | `#120A08` | Configurator band and footer surface |
| `--ink` | `#F7EAE2` | Primary headings, body copy, labels |
| `--ink-muted` | `#B8ABA4` | Secondary descriptions and muted labels |
| `--border` | `rgba(247, 234, 226, 0.12)` | Hairline section and card dividers |
| `--border-strong` | `rgba(247, 234, 226, 0.26)` | Input borders, secondary button outlines |
| `--accent` | `#D94E1F` | Burnt-vermilion primary CTA, active nav, popular tier, calendar selection |
| `--accent-bright` | `#E85222` | Highlights, active configurator tab, hover borders |
| `--accent-hover` | `#BF4116` | Hover state for primary CTAs |
| `--accent-soft` | `rgba(232, 82, 34, 0.14)` | Popular tier badge and today-row highlight |
| `--success` | `#22C55E` | Completed booking steps and confirmation icons |

## Typography

- **Display:** `Archivo` (`500`, `600`, `700`), tight `-0.02em` to `-0.03em` tracking, balanced headings (`text-wrap: balance`).
- **Body & UI:** `Manrope` (`400`, `500`, `600`, `700`), `16px` base, `1.6` line-height, `52–60ch` measure.
- **Tabular Numerals:** `.tabular` (`font-variant-numeric: tabular-nums`) on all `₹` prices, phone numbers, dates, and time slots.
- **Heading Rule:** Headings stand on their own without eyebrow/kicker labels above them.

## Layout & Components

- **Container:** `.sf-container` (`max-width: 1240px`, `32px` desktop / `20px` mobile horizontal padding).
- **Navigation (`Navbar`):** Sticky `72px` frosted stone bar (`rgba(246, 244, 240, 0.92)` + `backdrop-filter: blur(12px)`), graphite `/logo.png` (`filter: brightness(0)`), 4 routes, direct phone link, `Book Slot` CTA, and accessible mobile drawer (`<=900px`) with Escape key dismissal.
- **Buttons:** `.btn-primary` (`#141517` fill → `#C85A17` hover), `.btn-secondary` (`#FFFFFF` with hairline border), `.btn-accent` (`#C85A17` fill). All interactive elements carry visible `:focus-visible` `2px` outlines.
- **Surfaces:** Home uses an asymmetric split hero, sticky-intro 5-row service index, and 12-column asymmetric build gallery (`gallery-1.png`–`5.png`). Services uses category jump pills + 3-tier pricing tables with `?service=&tier=` deep links. Booking uses a 4-step wizard with Sunday/Saturday/same-day slot filtering and pre-filled WhatsApp handoff.
