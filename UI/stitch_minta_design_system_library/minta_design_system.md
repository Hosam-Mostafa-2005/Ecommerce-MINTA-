---
name: "MINTA — Modern Organic Marketplace"
description: "Foundational design system and reusable UI component library for MINTA, a modern organic multi-category e-commerce marketplace."
---

## Overview

MINTA is a modern multi-category e-commerce marketplace bringing together fashion, electronics, beauty, lifestyle, accessories, and everyday essentials in one welcoming shopping experience.

- **Brand Personality:** Modern, friendly, clean, approachable, natural, premium yet accessible, and trustworthy.
- **Design Direction:** Modern Organic — clean layouts, generous whitespace, soft organic shapes, subtle rounded corners, refined typography, balanced earthy-teal tones, and functional minimalism.
- **What to Avoid:** Excessive gradients, heavy drop shadows, overly playful or cartoonish UI, decorative clutter, unnecessary looping animations, and inconsistent component styling.

## Colors

MINTA anchors its visual identity in **Primary Deep Teal** (`#155E63`) and **Background Soft Sage Green** (`#D5DFD0`), paired with **Surface White** (`#FFFFFF`) cards and **Text Deep Charcoal** (`#252C2B`) for crisp, effortless legibility. **Secondary Muted Teal** (`#5F9994`) supports secondary actions and subtle highlights, while **Accent Soft Gold** (`#D5B98C`) is reserved for refined premium accents and ratings.

- **Primary Deep Teal (`#155E63`):** Primary buttons, active navigation, key interactive controls, and selected states.
- **Secondary Muted Teal (`#5F9994`):** Secondary actions, supporting UI elements, and subtle tonal highlights.
- **Background Soft Sage Green (`#D5DFD0`):** Main application canvas, large secondary sections, and spacious content areas.
- **Surface White (`#FFFFFF`):** Elevated product cards, form containers, modals, drawers, and input backgrounds.
- **Text Deep Charcoal (`#252C2B`):** Headings, primary body copy, and high-emphasis labels.
- **Accent Soft Gold (`#D5B98C`):** Subtle premium highlights, star ratings, and curated badges.

### Accessibility & Contrast Rules
- **Muted Teal (`#5F9994`):** Meets 3.2:1 on white, so never use it for body text on white or pair it with white text. Pair `bg-secondary` (`#5F9994`) with `on-secondary` (`#00201E`), or use `secondary-container` (`#E6F1F0`) with `on-secondary-container` (`#0C4F4B`).
- **Soft Gold (`#D5B98C`):** Never use as text on white or Soft Sage Green. Use `accent-container` (`#F7EFE1`) with `on-accent-container` (`#3F2D0C`), or `text-accent` only on `on-surface` (`#252C2B`) dark surfaces.
- **Secondary Text (`#4A5452`):** `on-surface-variant` clears WCAG AA/AAA on both Surface White (`7.6:1`) and Soft Sage Green (`5.6:1`).
- **Disabled States:** Avoid `opacity-*` reductions that drop contrast below 4.5:1. Style disabled controls with `bg-surface-variant` (`#EBE7DD`), `text-on-surface-variant` (`#4A5452`), `border-outline-variant` (`#DED9CD`), and `cursor-not-allowed`.

```yaml
colors:
  primary-deep-teal: "#155E63"
  secondary-muted-teal: "#5F9994"
  soft-sage-green: "#D5DFD0"
  surface-white: "#FFFFFF"
  deep-charcoal: "#252C2B"
  soft-gold: "#D5B98C"

  primary: "#155E63"
  on-primary: "#FFFFFF"
  primary-hover: "#004F54"
  primary-active: "#00363A"
  primary-container: "#E3EFEF"
  on-primary-container: "#00363A"

  secondary: "#5F9994"
  on-secondary: "#00201E"
  secondary-container: "#E6F1F0"
  on-secondary-container: "#0C4F4B"

  accent: "#D5B98C"
  on-accent: "#271900"
  accent-container: "#F7EFE1"
  on-accent-container: "#3F2D0C"

  background: "#D5DFD0"
  on-background: "#252C2B"
  surface: "#FFFFFF"
  on-surface: "#252C2B"
  surface-variant: "#EBE7DD"
  on-surface-variant: "#4A5452"
  surface-muted: "#F9F7F2"

  outline: "#8B9291"
  outline-variant: "#DED9CD"

  success: "#1E7A55"
  on-success: "#FFFFFF"
  success-container: "#E4F5EC"
  on-success-container: "#003824"

  warning: "#865300"
  on-warning: "#FFFFFF"
  warning-container: "#FFEEDE"
  on-warning-container: "#472A00"

  error: "#B83B3B"
  on-error: "#FFFFFF"
  error-container: "#FFEDEB"
  on-error-container: "#68000C"

  info: "#1D6587"
  on-info: "#FFFFFF"
  info-container: "#E4F3FF"
  on-info-container: "#00344A"
```

## Typography

MINTA pairs **Manrope** for English interfaces with **IBM Plex Sans Arabic** for Arabic copy, ensuring geometric clarity, open counters, and balanced proportions across both LTR and RTL experiences. Icons use **Phosphor Icons** in the regular rounded line style (`ph` by default, `ph-fill` for active or selected states); never use emojis as UI icons.

Icons: Phosphor Icons

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-xl:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.4px
  headline-xl-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  caption:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.15px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  arabic-body:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
```

## Layout & Spacing

MINTA uses a **12-column responsive grid** on desktop (`max-width: 1280px`, `24px` horizontal padding) and tablet (`768px`, `20px` padding), collapsing to a **4-column fluid grid** on mobile (`16px` padding). All spacing follows a strict **4px / 8px rhythm** so component internals and page-level sections align cleanly.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

MINTA relies on **tonal surface layering** and **crisp 1px warm-neutral borders** (`#DED9CD`) rather than heavy drop shadows. Surface White (`#FFFFFF`) cards sit naturally on Background Soft Sage Green (`#D5DFD0`). Subtle, diffused shadows are reserved strictly for elevated overlays such as dropdowns (`0 4px 16px rgba(37, 44, 43, 0.06)`), modals, and drawers (`0 12px 32px rgba(37, 44, 43, 0.10)`).

## Shapes

Soft organic rounded corners unify the entire marketplace, balancing approachability with clean geometric precision.

```yaml
rounded:
  xs: 4px
  sm: 8px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, responsive, and purposeful. Micro-interactions (button hover, chip selection, focus rings) settle within `150ms` using `ease-out`, while drawers, modals, and bottom sheets enter smoothly over `250ms` with a decelerating curve and exit in `150ms`. Never use decorative looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, clear, helpful, and reassuring. Speak like a knowledgeable curator rather than an aggressive salesperson.
- **Capitalisation:** Sentence case for headings, form labels, helper text, and navigation items; clear verb-object labels for actions (e.g., "Add to cart", "Apply filters", "Save address").
- **State Copy:** Error messages explain what went wrong and how to fix it in plain language. Empty states offer a clear next action.
- **Formatting:** Prices use explicit currency symbols and two decimals where applicable (`$48.00`); ratings show one decimal (`4.8`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
