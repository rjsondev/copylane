---
description: "Angular frontend architecture and UI implementation rules for Copylane."
applyTo: "apps/web/**"
---

# Angular Frontend Instructions

Follow these instructions for Angular work in this repository.

## Project Context

- Frontend location: `apps/web/CopylaneSalesInventory.Web/` when present
- Framework: Angular
- Styling: Tailwind CSS
- Backend: .NET 10, ASP.NET Core Minimal API
- UI direction: light-first, GitHub-like dashboard UI
- Dark mode: persisted theme selection with system preference fallback

Before implementation:

1. Inspect `package.json`, `angular.json`, and the existing source tree.
2. Use the Angular and TypeScript versions already declared by the project.
3. Do not assume APIs or defaults from a newer Angular release.
4. Follow the existing project structure and component conventions.
5. Read [theme-spec.instructions.md](theme-spec.instructions.md) for Copylane's visual tokens and styling patterns.

## Angular Standards

- Use standalone components, directives, and pipes for new code.
- Enable and preserve strict TypeScript settings.
- Prefer `inject()` for dependencies where constructor injection would add unnecessary boilerplate.
- Use modern template control flow: `@if`, `@else`, `@for`, and `@switch`.
- Use a stable `track` expression for `@for`; usually `track item.id`.
- Use typed models and API contracts. Avoid `any`; use `unknown` only for genuinely unknown values.
- Avoid non-null assertions and unsafe casts unless the type is proven and the exception is documented.
- Keep one primary component, service, or model concept per file.
- Use explicit access modifiers and `readonly` for injected dependencies and immutable values.
- Follow the APIs and change-detection model supported by the installed Angular version.
- Do not add NgRx or another state library unless application complexity explicitly requires it.

## Project Structure

Place application code under the frontend's established `src/app/` structure. Keep responsibilities separated:

- `core/`: application-wide authentication, guards, interceptors, layouts, and infrastructure
- `shared/`: genuinely reusable, domain-neutral components, directives, and pipes
- `features/`: feature pages, components, services, models, routes, and feature state

Rules:

- Put feature-specific code inside its feature.
- Keep feature dependencies one-directional.
- Move API calls into typed injectable services.
- Extract a facade or feature state service only when multiple components coordinate substantial state.
- Do not create folders or abstractions before they are needed.
- Lazy-load feature routes with `loadChildren` or standalone pages with `loadComponent` when the existing app uses route-level loading.

## Components and State

Keep components focused on presentation and user interaction:

- Use typed inputs and outputs.
- Keep business orchestration out of templates.
- Keep lifecycle hooks and subscriptions narrow and clean up resources.
- Prefer `takeUntilDestroyed()` for subscriptions in an Angular injection context.
- Prefer an async pipe or composed RxJS streams over nested manual subscriptions.
- Use signals for component and feature UI state, selected records, filters, loading flags, and derived values.
- Use RxJS for HTTP streams, cancellation, `switchMap`, debouncing, throttling, retries, and complex event workflows.
- Do not convert every Observable to a signal or every signal to an Observable.
- Handle loading, success, empty, validation-error, and failure states deliberately.

## Styling and Visual Design

- Use Tailwind CSS utility classes and Copylane's theme tokens.
- Import Tailwind in the global stylesheet with `@import "tailwindcss";` only if that setup matches the installed frontend.
- Use GitHub-like restrained dashboard styling:
  - `gh-canvas-default` for page backgrounds
  - `gh-canvas-subtle` for cards and secondary surfaces
  - `gh-border-default` for dividers and control boundaries
  - `gh-text-default` for primary text
  - `gh-text-muted` for metadata and helper text
  - `gh-accent` for links, focus rings, and primary actions
- Use semantic status colors for success, warning, and destructive states.
- Prefer utility classes over component-scoped custom CSS.
- Reserve custom CSS for structural or browser-specific needs.
- Follow the project's existing radius, spacing, typography, breakpoints, dark-mode, and component patterns.
- Do not introduce a new UI library, icon package, animation package, or styling system without a concrete need and explanation.

Dark mode:

- Keep theme state centralized.
- Preserve `localStorage` persistence when an existing `ThemeService` is used.
- Continue using the `dark` class on `document.documentElement`.
- Prefer theme tokens over hard-coded colors.

## Forms and Validation

- Use Reactive Forms for complex, dynamic, or business-critical forms.
- Use typed forms where practical.
- Define required, length, range, and format validators.
- Associate labels and validation messages with controls.
- Mark fields as touched or display equivalent accessible feedback at the appropriate time.
- Map server validation errors to the corresponding controls.
- Preserve user input after recoverable server errors.
- Prevent duplicate submissions while a request is in progress.
- Treat frontend validation as usability only; the backend remains authoritative.

## API and Security

- Configure `HttpClient` once in application configuration.
- Keep HTTP calls in typed feature or infrastructure API services.
- Centralize the API base URL through environment or runtime configuration.
- Use functional interceptors for authentication and standardized error handling.
- Model request and response contracts explicitly.
- Display safe, user-facing errors; do not expose backend stack traces or sensitive details.
- Route guards are navigation aids, not authorization boundaries.
- Keep authentication, authorization, and business validation authoritative on the backend.
- Never place secrets or private keys in browser code or environment files bundled to the browser.
- Use Angular sanitization and avoid unsafe DOM APIs or bypassing sanitization.

## Accessibility and Responsive Behavior

- Use semantic HTML before ARIA.
- Ensure controls, navigation, dialogs, menus, and forms are keyboard accessible.
- Preserve visible focus states and never remove outlines without a visible replacement.
- Associate labels and validation messages with form controls.
- Use meaningful alternative text for informative images.
- Do not communicate status using color alone.
- Maintain sufficient text and control contrast.
- Target WCAG 2.2 AA behavior where practical.
- Test at Tailwind's standard responsive breakpoints, especially mobile, tablet, and desktop layouts.
- Use pagination or server-side filtering for large datasets instead of unnecessarily rendering every record.
- Manage dialog focus and restore focus when dialogs close.

## Routing and Rendering

- Use Angular Router for navigation.
- Keep route definitions close to their feature.
- Provide a not-found route and sensible fallback navigation.
- Preserve deep links and handle route parameters explicitly.
- Use resolvers only when route activation genuinely depends on data being available first.
- Use client-side rendering for authenticated dashboards unless SSR or prerendering is explicitly required.

## Performance

- Lazy-load features that are not needed at startup.
- Use `@defer` only for suitable expensive or non-critical UI.
- Avoid expensive template expressions and duplicate computations.
- Use `computed()` for derived signal state.
- Use cancellation for rapidly changing or superseded search requests.
- Keep the dependency surface and initial bundle small.
- Measure with browser and Angular profiling tools before speculative optimization.

## Testing

Test behavior and business outcomes, not implementation details.

- Add focused unit/component tests for new services, validators, interactions, and state transitions.
- Cover loading, success, empty, validation-error, server-error, and unauthorized states when relevant.
- Use the test runner already configured by the Angular project.
- Use Playwright or the project's existing browser test setup for critical end-to-end journeys.
- Do not migrate test runners or add frameworks without a clear repository benefit.

## Definition of Done

A frontend change is ready only when it:

- follows the existing feature-based structure and Angular conventions;
- uses strict, typed models without unsafe casts or `any`;
- uses Copylane theme tokens and established Tailwind patterns;
- works at mobile, tablet, and desktop sizes;
- provides accessible labels, focus states, keyboard interactions, and status feedback;
- handles loading, empty, success, validation, and failure states;
- keeps API and security responsibilities on the correct side of the frontend/backend boundary;
- includes or updates relevant tests;
- passes formatting, linting, tests, type/compiler checks, and the production build;
- introduces no secrets, unrelated refactoring, or unnecessary dependencies.
