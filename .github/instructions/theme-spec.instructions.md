---
description: "Theme tokens, visual styling, and component design guidance for the Angular frontend."
applyTo: "apps/web/CopylaneSalesInventory.Web/**"
---

# 🎨 Design System & Theme Documentation

## 1. Overview

This application is intentionally modeled after GitHub’s product language: calm, developer-first, highly legible, and grounded in a restrained neutral palette with a strong blue action color. The visual identity is a light-first dashboard interface that carries GitHub’s familiar patterns for page backgrounds, subtle surfaces, borders, muted metadata, and strongly differentiated primary actions.

The project uses Angular as the frontend framework and Tailwind CSS as its styling foundation. Tailwind is imported in the global stylesheet via `@import "tailwindcss";`, and the design system is extended using custom tokens under `@theme`. These tokens are then consumed as utility classes such as `bg-gh-canvas-default`, `text-gh-text-default`, and `border-gh-border-default`, which mirrors GitHub’s token-based UI composition and keeps the codebase coherent and reusable.

## 2. Color Palette

The design system is deliberately minimal and structured around GitHub’s own neutral semantics: clean backgrounds, muted borders, strong primary text, and a single clear accent color for interactive emphasis. GitHub’s palette is intentionally not saturated; it prioritizes functional clarity, contrast, and trust over decorative flair.

### 🟦 Core Brand Colors

| Token Name | Utility Class | Hex Code | Intended Usage |
| --- | --- | --- | --- |
| gh-accent | bg-gh-accent / text-gh-accent / border-gh-accent | #0969da | Primary actions, links, focus rings, and UI emphasis |
| gh-accent-dark | dark accent derived from theme tokens | #2f81f7 | Dark mode equivalent used for the same interactive emphasis |

### ⬜ Grays & Neutral Tones

| Token Name | Utility Class | Hex Code | Intended Usage |
| --- | --- | --- | --- |
| gh-canvas-default | bg-gh-canvas-default | #ffffff | Main page background in light mode |
| gh-canvas-subtle | bg-gh-canvas-subtle | #f6f8fa | Cards, sub-panels, secondary surfaces |
| gh-border-default | border-gh-border-default | #d0d7de | Default dividers, field borders, panel outlines |
| gh-text-default | text-gh-text-default | #24292f | Primary typography and core interface text |
| gh-text-muted | text-gh-text-muted | #57606a | Secondary labels, metadata, helper content |

Dark mode equivalents:

| Token Name | Utility Class | Hex Code | Intended Usage |
| --- | --- | --- | --- |
| gh-canvas-default | bg-gh-canvas-default | #0d1117 | Main dark app background |
| gh-canvas-subtle | bg-gh-canvas-subtle | #161b22 | Elevated dark cards and containers |
| gh-border-default | border-gh-border-default | #30363d | Dark borders and separators |
| gh-text-default | text-gh-text-default | #e6edf3 | Primary text in dark mode |
| gh-text-muted | text-gh-text-muted | #8b949e | Muted text such as metadata and helper labels |

### ⚠️ Status & Feedback Colors

GitHub’s interface typically keeps status colors as explicit, recognizable accents rather than a broad custom palette. This project follows the same pattern with strong semantic signaling for destructive and success states.

| Token Name | Utility Class | Hex Code | Intended Usage |
| --- | --- | --- | --- |
| danger-red | border-[#d1242f] / bg-[#fff1f0] / text-[#cf222e] | #cf222e | Destructive actions, archive/cancel-critical states |
| danger-red-soft | bg-[#fff1f0] | #fff1f0 | Soft error or destructive attention backgrounds |
| danger-red-dark | dark:bg-[#3d1e25] / dark:text-[#ffb3b3] | #3d1e25 / #ffb3b3 | Dark mode destructive styling |
| success-green | semantic success UI | #1f883d (GitHub convention) | Confirmed success states and positive feedback |
| warning-yellow | label indicators | #d4a72c (typical GitHub-style warning tone) | Non-critical warnings or status emphasis |

This remains intentionally sparse, which is highly consistent with GitHub’s own design discipline.

## 3. Typography

### Font Families

The typography system is intentionally based on the browser and operating system default sans stack rather than a custom webfont. This is a strong GitHub-style pattern: it is reliable, fast, and highly legible across platforms.

- Primary: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- Secondary / fallback: system sans stack
- Monospace: available via standard browser monospace fallbacks when necessary, though not heavily used in this dashboard

This choice keeps the interface crisp, neutral, and consistent across environments.

### Heading Styles

The project does not define a custom type scale; it relies on Tailwind utility classes to create a practical hierarchy for dashboard content. The design remains faithful to GitHub’s functional layout style.

| Element | Styling | Notes |
| --- | --- | --- |
| h1 | `text-3xl font-semibold tracking-tight` | Primary page heading and summary header |
| h2 | `text-xl font-semibold` | Section titles and grouped content headings |
| h3 | `text-lg font-semibold` | Card titles and smaller grouped panels |
| Labels | `text-sm font-medium` | Form field labels and descriptive metadata |
| Small metadata | `text-xs font-medium` | Status badges, timestamps, and helper labels |

### Body & Captions

The body text system is designed to stay simple and readable:

- Base text: `text-gh-text-default`
- Secondary text: `text-gh-text-muted`
- Descriptive paragraph copy: `text-sm leading-6`
- Caption or metadata: `text-xs`
- Link emphasis: `text-gh-accent hover:underline`

This is very close to GitHub’s actual UI conventions: content has hierarchy through weight, color, and spacing rather than ornamental typography.

## 4. Layout & Spacing

### Breakpoints

This project relies on Tailwind’s standard responsive breakpoints, with the dashboard UI using `sm`, `md`, and general container patterns for adaptation:

| Breakpoint | Value |
| --- | --- |
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

Common usage includes:

- `sm:px-6` for elevated horizontal padding on larger screens
- `md:grid-cols-2` for split-card layouts
- `sm:flex-row` for horizontal layout adjustments

### Global Spacing Scales

The spacing system follows Tailwind’s default scale with a restrained, GitHub-like rhythm. The project focuses on compact density without feeling crowded.

- container width: `max-w-6xl` with `mx-auto`
- content padding: `px-4`, `sm:px-6`, and `py-8`
- cards and surfaces: `p-5` and `p-3`
- grid and flex gaps: `gap-3`, `gap-4`, `gap-6`
- badge/chip spacing: `px-2.5 py-0.5`
- button spacing: `px-3 py-1.5` or `px-3 py-2`

### Border Radii & Shadows

The geometric language is intentionally soft and understated, matching GitHub’s minimal UI approach:

- `rounded-md` for most controls and surfaces
- `rounded-xl` for dialogs and more prominent modals
- `rounded-full` for pill badges and status tags
- `shadow-sm` for light card depth
- `shadow-lg` for dropdowns and floating menus
- `shadow-2xl` for modal surfaces

Shadows are subtle. The goal is not visual drama, but clarity and separation between surfaces.

## 5. UI Components & Tailwind Patterns

### Buttons

The project uses a restrained, GitHub-like action hierarchy:

- Primary CTA:
  - `bg-gh-accent text-white`
  - `hover:brightness-110`
  - `focus:outline-2 focus:outline-offset-2 focus:outline-gh-accent`
- Secondary action:
  - `border border-gh-border-default bg-gh-canvas-default text-gh-text-default`
  - `hover:border-gh-accent hover:text-gh-accent`
- Destructive action:
  - `border-[#d1242f] bg-[#fff1f0] text-[#cf222e]`
  - dark mode equivalent with red-tinted dark surfaces

This is consistent with GitHub’s own action language: recognition comes from hierarchy and spacing, not loud colors.

### Form Inputs

Text fields, selects, and similar controls follow a clear GitHub pattern:

- `rounded-md border border-gh-border-default bg-gh-canvas-default`
- `px-3 py-2 text-sm text-gh-text-default`
- `focus:border-gh-accent focus:ring-2 focus:ring-gh-accent/20`

The effect is familiar and highly legible: the border is neutral by default, then becomes accent-colored on focus. This is a hallmark of GitHub’s forms and keeps the interface clean and predictable.

Checkboxes and switches are intentionally compact and functional. Toggle controls use an inline pill with `role="switch"` and a simple knob that shifts position when enabled.

### Cards & Containers

Cards are designed as low-noise containers:

- `border border-gh-border-default bg-gh-canvas-subtle`
- `rounded-md`
- `p-5`
- `shadow-sm`

The distinction between `gh-canvas-default` and `gh-canvas-subtle` is important:

- default canvas = main page background
- subtle canvas = card and panel surface
- border = separation without strong contrast

This produces a layered but calm experience that feels very close to GitHub’s dashboard surfaces.

## 6. Angular Integration & Best Practices

### Dark Mode Implementation

Dark mode is controlled by the Angular `ThemeService`, which is provided in the application root. The service works as follows:

- reads the persisted theme from `localStorage`
- falls back to the user’s `prefers-color-scheme: dark` preference
- toggles the `dark` class on `document.documentElement`
- stores the selection for future visits

This is a clean and effective pattern because it keeps theme concerns centralized and lets the rest of the UI remain declarative and token-driven.

### Theme Variables

Tailwind is extended through CSS custom properties in `@theme` in the global stylesheet. Those values are then mapped into utility classes throughout the Angular templates. This is consistent with a GitHub-like design token system, because it centralizes color decisions and makes them easy to update globally.

Benefits of this approach:

- one source of truth for palette values
- runtime theme switching via the `.dark` class
- no scattered hex values in component templates
- consistent token usage throughout the application

### Component Guidelines

To stay aligned with the codebase’s visual system, Angular templates should continue to favor utility classes and design tokens instead of custom inline style overrides.

Recommended patterns:

- `bg-gh-canvas-default` for page backgrounds
- `bg-gh-canvas-subtle` for cards and nested panels
- `border-gh-border-default` for interface dividers and control boundaries
- `text-gh-text-default` and `text-gh-text-muted` for visual hierarchy
- `bg-gh-accent` and `text-gh-accent` for primary calls to action and links
- `focus:border-gh-accent focus:ring-2 focus:ring-gh-accent/20` for consistent interaction states

To keep markup readable and maintainable:

- prefer utility classes over bespoke CSS for the normal design language
- group repeated UI patterns into shared components when they recur
- reserve custom CSS for structural or browser-specific edge cases, not standard token-based styling

This is the key to preserving a GitHub-like product feel while keeping the codebase clean and scalable.
