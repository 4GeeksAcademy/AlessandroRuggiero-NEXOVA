
## Colors

The palette preserves Nexova's exact brand tokens alongside contrast-verified semantic roles for light-mode SaaS interfaces.

- **Midnight (`#0b1220`):** Primary high-contrast ink for headings, key metrics, and active states.
- **Deep Blue (`#14243a`):** Secondary dark surface and structural chart/header tone.
- **Teal (`#0d9488`):** Signature brand accent for primary interactive highlights, active indicators, and data visualization.
- **Teal Ink (`#0f766e`):** High-contrast accessible teal for text links, badges, and white-text primary buttons.
- **Mint (`#5eead4`):** Soft luminous accent for secondary chart series, subtle focus rings, and positive highlights.
- **Cloud (`#f4f7fb`):** Primary application canvas background.
- **Slate (`#526176`):** Secondary muted ink for subtitles, axis labels, and metadata.
- **Line (`#dce4ec`):** Discrete 1px border and divider color.
- **White (`#ffffff`):** Elevated card and header surface.

```yaml
colors:
  midnight: "#0b1220"
  deep-blue: "#14243a"
  teal: "#0d9488"
  teal-ink: "#0f766e"
  mint: "#5eead4"
  cloud: "#f4f7fb"
  slate: "#526176"
  line: "#dce4ec"
  white: "#ffffff"
  teal-tint: "#F2FFFC"
  teal-container: "#E6F4F0"
  deep-blue-tint: "#EBF1FF"
  slate-soft: "#69788E"
  warning: "#B45309"
  warning-container: "#FEF3C7"
  error: "#BA1A1A"
  error-container: "#FFEDEA"
  light:
    primary: "#0f766e"
    on-primary: "#ffffff"
    secondary: "#14243a"
    on-secondary: "#ffffff"
    surface: "#ffffff"
    on-surface: "#0b1220"
    surface-canvas: "#f4f7fb"
    on-surface-muted: "#526176"
    outline: "#dce4ec"
    error: "#BA1A1A"
    on-error: "#ffffff"
```

## Typography

**Manrope** is used exclusively for titles, section headers, and prominent KPI figures to project geometric precision. **DM Sans** handles all body copy, navigation links, table/chart labels, and interactive controls for effortless legibility at small sizes. Numeric metrics and percentages use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

The dashboard uses a **Fixed-Max-Width 12-Column Grid** (`max-w-[1280px]`) centered on the `Cloud` (`#f4f7fb`) canvas with generous outer margins. An 8px base rhythm (with 4px half-steps) governs all internal card padding and inter-card gaps.

- **Desktop (`>= 1024px`):** Multi-column grid (4-column KPI row, 2-column chart splits, asymmetric 7/5 or 6/6 analytical pairings) with `24px` gutters.
- **Tablet (`768px – 1023px`):** 2-column KPI grid and stacked or 2-column chart panels.
- **Mobile (`< 768px`):** Single-column vertical stack with `16px` page padding and collapsible header navigation.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Surface hierarchy relies on **tonal contrast and discrete 1px `Line` (`#dce4ec`) borders** paired with ultra-soft ambient shadows (`0 1px 2px rgba(11, 18, 32, 0.04)`). Cards sit cleanly on `White` (`#ffffff`) over `Cloud` (`#f4f7fb`). Avoid heavy drop shadows, glassmorphism, backdrop blurs, or decorative gradients.

## Shapes

Corners are **slightly rounded** to feel modern and approachable without losing corporate rigor. Interactive buttons and inputs use `8px` (`DEFAULT`), cards and chart containers use `12px` (`md`), and status tags use `6px` (`sm`) or `9999px` (`full`) pills.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, quiet, and functional. Interactive hover states and file-upload feedback respond within `150ms` using `ease-out`. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is direct, analytical, and free of marketing fluff. Product labels and navigation follow the Nexova brand voice in Spanish (`Inicio`, `Talento`, `Seleccionar archivo`), paired with standardized English analytical labels where specified (`Incident Analytics`, `CSV ANALYSIS`, `Total Records`, `Data Quality`, `Download Analysis CSV`). Numbers are always formatted cleanly with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
