---
description: "Angular frontend architecture and implementation guidance."
applyTo: "apps/web/**"
---

# Frontend Architecture

## Purpose

Use a modular, feature-first Angular structure that separates infrastructure, reusable UI, layouts, and domain features.

Before changes:

- Inspect `package.json`, `angular.json`, `src/app/app.routes.ts`, and the existing source tree.
- Use installed Angular, TypeScript, and Tailwind versions.
- Read [theme-spec.instructions.md](theme-spec.instructions.md).

## Structure

Place code under `src/app/`:

```text
core/
  guards/
  interceptors/
  services/
  config/
  models/
shared/
  components/
  pipes/
layout/
features/
  <feature-name>/
    components/
    pages/
    models/
    services/
    <feature-name>.routes.ts
```

- `core/`: application-wide infrastructure and singleton concerns.
- `shared/`: domain-neutral components and stateless transformations.
- `layout/`: application shell and structural composition.
- `features/`: domain use cases, pages, models, routes, API services, and feature state.

Do not create folders or abstractions before they have a clear responsibility. Existing structure takes precedence unless it conflicts with these boundaries.

## Principles

- Feature-first: keep business areas isolated under `features/`.
- Separation of concerns: infrastructure, UI primitives, layout, and domain logic have distinct owners.
- One-directional dependencies: features may use `core`, `shared`, and `layout`; infrastructure and shared code must not depend on features.
- Reuse only stable, cross-feature behavior.
- Route-level boundaries: feature routes belong in the feature and should be lazy-loaded.
- Minimal abstractions: prefer straightforward components and services over stores or frameworks until real complexity requires them.

## Core

Contain authentication/session state, API configuration, HTTP client setup, interceptors, application models, theme infrastructure, and route guards.

- Configure `HttpClient` once in application configuration.
- Keep HTTP calls in typed injectable API services.
- Model request/response contracts explicitly.
- Route guards assist navigation; backend authorization remains authoritative.
- Never expose secrets or private keys in browser code.

## Shared

Create domain-neutral, presentation-focused components with typed inputs and outputs. Shared components must not contain feature-specific models or business rules.

Use pipes only for lightweight, deterministic presentation transforms.

## Layout

Keep navbar, header, footer, sidebar, theme switching, page containers, and `RouterOutlet` composition in `layout/`.

Layout components handle framing, not domain business logic. Navigation must support active states, keyboard use, and small screens.

## Features

Features contain all directly related pages, components, models, routes, API services, and state.

- Do not reach into unrelated feature internals.
- Keep view logic in pages.
- Extract a feature facade/state service when multiple components coordinate substantial state.
- Extract shared behavior only when it is genuinely cross-feature.

## Routing

- Use Angular Router and standalone routes.
- Use `loadComponent()` or `loadChildren()` for lazy loading.
- Keep route definitions close to the feature.
- Preserve deep links and type route parameters.
- Provide a not-found route and sensible fallback.
- Use resolvers only when activation requires data to be available first.

## State and Data Flow

- Component state: local UI behavior.
- Signals: component/feature UI state and derived values.
- RxJS: HTTP, cancellation, debouncing, retries, and complex event workflows.
- Injectable services: remote API access.
- Facades/stores: only when multiple components coordinate substantial state.

- Keep API contracts in typed models/interfaces.
- Avoid nested manual subscriptions; prefer `async`, composed streams, or `takeUntilDestroyed()`.
- Cancel superseded requests.
- Handle loading, success, empty, validation, unauthorized, and recoverable failure states.
- Do not convert every Observable to a signal or every signal to an Observable.

## Angular Rules

- Use standalone components, directives, and pipes.
- Preserve strict TypeScript settings.
- Prefer `inject()` for dependency injection.
- Use `@if`, `@else`, `@for`, and `@switch`.
- Use stable `track` expressions; typically `track item.id`.
- Avoid `any`, unsafe casts, and non-null assertions.
- Keep one primary concept per file.
- Use explicit access modifiers and `readonly` for dependencies and immutable values.
- Use typed inputs and outputs.
- Follow Angular 21 APIs and change-detection behavior.
- Do not add NgRx or another state library without clear complexity.

## Styling

- Use Tailwind utilities and Copylane theme tokens.
- Follow [theme-spec.instructions.md](theme-spec.instructions.md).
- Prefer utilities over component CSS.
- Reserve custom CSS for structural or browser-specific needs.
- Use theme tokens instead of hard-coded colors.
- Keep theme state centralized, persist to `localStorage`, and apply the `dark` class to `document.documentElement`.
- Do not add UI, icon, animation, or styling systems without a concrete need.

## Forms and API

- Use Reactive Forms for complex or business-critical forms.
- Use typed forms and validators for required, length, range, and format rules.
- Associate labels and validation messages with controls.
- Map server validation to controls and preserve input after recoverable errors.
- Prevent duplicate submissions.
- Frontend validation improves usability; backend validation is authoritative.
- Centralize API configuration.
- Use functional interceptors for authentication and standardized errors.
- Display safe errors without stack traces or sensitive details.
- Use Angular sanitization; never bypass it or use unsafe DOM APIs.

## Accessibility and UX

- Use semantic HTML before ARIA.
- Make controls, navigation, dialogs, menus, and forms keyboard accessible.
- Preserve visible focus and accessible labels.
- Do not communicate status through color alone.
- Maintain contrast and target WCAG 2.2 AA where practical.
- Test mobile, tablet, and desktop breakpoints.
- Use pagination or server-side filtering for large datasets.
- Manage dialog focus and restore it on close.
- Support loading, empty, success, validation, and failure states.

## Performance

- Lazy-load features not needed at startup.
- Use `@defer` only for suitable expensive or non-critical UI.
- Avoid expensive template expressions and duplicate calculations.
- Use `computed()` for derived signal state.
- Keep initial bundles and dependencies small.
- Measure before speculative optimization.

## Testing

- Test behavior and outcomes, not implementation details.
- Cover services, validators, interactions, state transitions, and relevant loading/error states.
- Use the configured Angular test runner.
- Use Playwright or existing browser tooling for critical journeys.
- Do not migrate test runners or add frameworks without clear benefit.

## Definition of Done

A change is ready only when it:

- preserves feature boundaries and Angular conventions;
- uses strict typed code without `any` or unsafe casts;
- uses theme tokens and established Tailwind patterns;
- works across mobile, tablet, and desktop;
- is keyboard and screen-reader accessible;
- handles relevant UI states;
- keeps API/security responsibilities on the correct boundary;
- includes relevant tests;
- passes formatting, linting, tests, type checks, and production build;
- introduces no secrets or unnecessary dependencies.
