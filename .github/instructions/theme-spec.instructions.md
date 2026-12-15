---
description: "Concise GitHub-like theme tokens and Angular/Tailwind styling rules."
applyTo: "apps/web/Copylane.Web/**"
---

# Copylane Theme

Use a calm, light-first, GitHub-like dashboard style. Build with Angular and Tailwind utilities; keep the palette restrained and content legible.

## Tokens

Define these in `src/styles.css` under `@theme`:

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `gh-accent` | `#0969da` | `#2f81f7` | Primary actions, links, focus |
| `gh-canvas-default` | `#ffffff` | `#0d1117` | Page background |
| `gh-canvas-subtle` | `#f6f8fa` | `#161b22` | Cards and panels |
| `gh-border-default` | `#d0d7de` | `#30363d` | Borders and dividers |
| `gh-text-default` | `#24292f` | `#e6edf3` | Primary text |
| `gh-text-muted` | `#57606a` | `#8b949e` | Secondary text |

Use semantic status colors only when needed: `danger-red` `#cf222e`, `success-green` `#1f883d`, and `warning-yellow` `#d4a72c`.

## Styling

- Import Tailwind in the global stylesheet.
- Use system sans-serif typography.
- Use `h1 text-3xl font-semibold tracking-tight`, `h2 text-xl font-semibold`, and `h3 text-lg font-semibold`.
- Use `text-sm font-medium` for labels and `text-xs` for metadata.
- Prefer `text-gh-text-default`, `text-gh-text-muted`, and `text-gh-accent hover:underline`.

## Layout

- Use Tailwind breakpoints and compact spacing.
- Containers: `max-w-6xl mx-auto`, `px-4 sm:px-6`, and `py-8`.
- Cards: `p-5`, `rounded-md`, `border border-gh-border-default`, `bg-gh-canvas-subtle`, and `shadow-sm`.
- Use `gap-3`, `gap-4`, or `gap-6`; use `rounded-full` for badges.

## Components

- Primary button: `bg-gh-accent text-white`, `hover:brightness-110`, and visible accent focus.
- Secondary button: `border border-gh-border-default bg-gh-canvas-default text-gh-text-default`; hover with accent border/text.
- Input: `rounded-md border border-gh-border-default bg-gh-canvas-default px-3 py-2 text-sm`; use `focus:border-gh-accent focus:ring-2 focus:ring-gh-accent/20`.
- Keep destructive UI red-tinted and success UI green; do not add extra palette colors.

## Angular and Dark Mode

- Use Tailwind utilities and theme tokens instead of custom CSS or inline colors.
- Keep theme state in an Angular root `ThemeService`.
- Persist the selection in `localStorage`, fall back to `prefers-color-scheme`, and toggle `.dark` on `document.documentElement`.
- Preserve keyboard focus, labels, contrast, semantic HTML, and responsive behavior.
