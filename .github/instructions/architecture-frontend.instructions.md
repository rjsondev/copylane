# Angular Web Application Development Instructions

> **Purpose:** Establish consistent, maintainable, secure, and
> performant standards for building websites and web applications with
> Angular.
>
> **Baseline:** Angular 21+, standalone-first architecture, strict
> TypeScript, and an ASP.NET Core Minimal API backend where applicable.
>
> **Version rule:** Follow the documentation for the project's installed
> Angular major version. Do not apply APIs or defaults from a newer
> Angular release without verifying compatibility.

------------------------------------------------------------------------

## 1. Core Engineering Principles

1.  Prefer simple, readable solutions over unnecessary abstractions.
2.  Organize code around business features, not only technical file
    types.
3.  Keep components focused on presentation and user interaction.
4.  Separate UI state, asynchronous workflows, API communication, and
    business rules.
5.  Reuse code when there is a real, stable reuse case; do not
    generalize prematurely.
6.  Keep dependencies explicit and avoid circular feature dependencies.
7.  Make accessibility, security, performance, and testability part of
    implementation---not cleanup tasks.
8.  Keep the application buildable and testable after each meaningful
    change.
9.  Follow existing project conventions unless there is a clear reason
    to improve them.
10. Do not introduce libraries or architectural patterns without
    explaining the benefit.

## 2. Angular and TypeScript Standards

-   Use standalone components, directives, and pipes for new
    development.
-   Use strict TypeScript settings.
-   Prefer `inject()` where it improves clarity and avoids unnecessary
    constructor boilerplate.
-   Use Angular's modern template control flow: `@if`, `@else`, `@for`,
    and `@switch`.
-   Always provide a stable tracking expression with `@for`, usually
    `track item.id`.
-   Use typed models and API contracts. Avoid `any`; use `unknown` when
    a value is genuinely not yet known.
-   Prefer `readonly` for dependencies and values that should not be
    reassigned.
-   Use explicit access modifiers where they improve clarity.
-   Keep one primary component, service, or model concept per file.
-   Use descriptive names and consistent Angular file naming.
-   Avoid non-null assertions (`!`) and unsafe type assertions unless
    the reason is documented.
-   Do not use deprecated APIs when a supported alternative exists.

Example:

``` typescript
@Component({
  selector: 'app-product-list',
  standalone: true,
  templateUrl: './product-list.component.html',
})
export class ProductListComponent {
  private readonly productApi = inject(ProductApiService);

  readonly products = signal<Product[]>([]);
  readonly searchTerm = signal('');

  readonly filteredProducts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();

    return this.products().filter(product =>
      product.name.toLowerCase().includes(term)
    );
  });
}
```

## 3. Project Structure

Use a feature-based structure. Keep application-wide infrastructure in
`core`, genuinely reusable building blocks in `shared`, and business
functionality in `features`.

``` text
src/app/
├── core/
│   ├── auth/
│   ├── guards/
│   ├── interceptors/
│   ├── layouts/
│   └── services/
├── shared/
│   ├── ui/
│   ├── components/
│   ├── directives/
│   └── pipes/
├── features/
│   ├── dashboard/
│   ├── products/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── models/
│   │   └── products.routes.ts
│   ├── inventory/
│   ├── sales/
│   └── warehouses/
├── app.config.ts
└── app.routes.ts
```

### Structure rules

-   Put feature-specific components, services, models, and routes inside
    that feature.
-   Put only application-wide singleton infrastructure in `core`.
-   Put reusable, domain-neutral UI elements in `shared`.
-   Do not turn every component into a shared component.
-   Avoid creating empty folders or files before they are needed.
-   Keep feature dependencies one-directional where possible.
-   Extract a facade or feature state service only when multiple
    components need coordinated state or the feature's orchestration is
    becoming complex.

## 4. Component Design

-   Keep components small and focused on one UI responsibility.
-   Move API calls into injectable services.
-   Move substantial state orchestration into a feature-level service or
    facade when justified.
-   Prefer inputs and outputs with clear, typed contracts.
-   Use presentational components for reusable UI that does not own
    business workflows.
-   Avoid components with excessive inputs, outputs, flags, or unrelated
    responsibilities.
-   Use Angular lifecycle hooks only when needed; clean up subscriptions
    and external resources.
-   Prefer `takeUntilDestroyed()` for subscriptions tied to an Angular
    injection context.
-   Do not subscribe manually when a template-friendly alternative such
    as `async` pipe is clearer.
-   Avoid putting complex business logic in templates.

## 5. State Management: Signals and RxJS

Use each tool for the problem it solves best.

### Use Signals for

-   Component and feature UI state.
-   Selected records and filters.
-   Loading, error, and empty-state flags.
-   Derived values using `computed()`.
-   State that is read synchronously by templates.

### Use RxJS for

-   HTTP request streams.
-   Debouncing and throttling.
-   Cancellation and request switching (`switchMap`).
-   Combining asynchronous streams.
-   Retry and other stream orchestration.
-   Event streams and complex asynchronous workflows.

Guidelines:

-   Do not convert every Observable to a Signal or every Signal to an
    Observable.
-   Use `switchMap` for search requests where newer input should cancel
    older requests.
-   Use `debounceTime` and `distinctUntilChanged` where they improve
    request efficiency.
-   Handle errors deliberately; do not silently swallow them.
-   Avoid nested subscriptions. Compose streams with RxJS operators.
-   Use `computed()` for derived state instead of manually synchronizing
    duplicate state.
-   Do not add NgRx or another global state library by default.
    Introduce one only when application complexity and team needs
    justify it.

## 6. Routing and Application Loading

-   Use Angular Router for navigation.
-   Lazy-load feature routes with `loadChildren` or standalone pages
    with `loadComponent`.
-   Keep route definitions close to their feature.
-   Use route guards to control navigation and improve user experience.
-   Use resolvers only when route activation genuinely depends on data
    being available first.
-   Provide a not-found route and sensible fallback navigation.
-   Preserve deep-link behavior and handle route parameters explicitly.

**Security rule:** Route guards are not an authorization boundary. Every
protected operation must be authorized by the backend.

Example:

``` typescript
export const routes: Routes = [
  {
    path: 'products',
    loadChildren: () =>
      import('./features/products/products.routes')
        .then(m => m.PRODUCT_ROUTES),
  },
];
```

## 7. API Communication

-   Configure `HttpClient` once in the application configuration.
-   Use functional interceptors for cross-cutting concerns such as
    authentication and standardized error handling.
-   Centralize the API base URL through environment-specific
    configuration or the project's runtime configuration approach.
-   Keep HTTP calls in typed API services, not directly in page
    components.
-   Define request and response models based on the backend contract.
-   Handle loading, success, empty, validation-error, and failure
    states.
-   Use cancellation where appropriate, especially for search and
    rapidly changing filters.
-   Avoid duplicating headers, URL fragments, and error-handling logic.
-   Do not assume every successful response has the same shape; model
    the actual API contract.
-   Do not expose backend stack traces or sensitive server details in
    the UI.

Example:

``` typescript
@Injectable({ providedIn: 'root' })
export class ProductApiService {
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('/api/products');
  }
}
```

## 8. Authentication and Security

-   Use HTTPS in all deployed environments.
-   Prefer secure, `HttpOnly`, `Secure`, appropriately `SameSite`
    cookies when the system architecture supports cookie-based
    authentication; implement CSRF protection where required.
-   If using bearer tokens, define a deliberate token storage and
    refresh strategy. Avoid storing long-lived sensitive tokens in
    `localStorage`.
-   Attach credentials or tokens through a centralized, carefully scoped
    mechanism.
-   Do not attach authentication headers to unrelated third-party
    origins.
-   Never put secrets, private keys, database credentials, or signing
    keys in frontend code or environment files bundled into the browser.
-   Treat all client input and client state as untrusted.
-   Enforce authentication, authorization, validation, and business
    rules on the backend.
-   Use Angular's normal escaping and sanitization. Avoid direct DOM
    manipulation and unsafe HTML APIs.
-   Do not bypass Angular sanitization unless there is a reviewed,
    well-understood security requirement.
-   Protect cookie-authenticated requests against CSRF.
-   Review dependencies and keep Angular and packages patched.

## 9. Forms and Validation

-   Use Reactive Forms for complex, business-critical, or dynamic forms.
-   Use typed forms where practical.
-   Define required, length, range, and format validators.
-   Show clear, accessible validation messages near the relevant
    controls.
-   Mark fields as touched or otherwise expose validation feedback at
    appropriate times.
-   Prevent duplicate submissions while a request is in progress.
-   Map backend validation errors to the corresponding controls where
    possible.
-   Preserve user input when a recoverable server error occurs.
-   Validate on both client and server. Frontend validation is for
    usability, not security.
-   Do not use custom validators when built-in validators are
    sufficient.

## 10. Reusable UI and Design System

Build a small, consistent set of reusable UI primitives where there is a
real need.

Examples:

-   Buttons and links.
-   Form fields and validation messages.
-   Dialogs and confirmation prompts.
-   Tables, sorting, and pagination.
-   Search and filter controls.
-   Loading indicators, skeletons, and empty states.
-   Toasts or notification components.

Standards:

-   Use consistent typography, spacing, colors, borders, and interaction
    states.
-   Prefer Tailwind CSS when it is the project's chosen styling system.
-   Keep component styles scoped and avoid broad global selectors.
-   Use semantic HTML before adding ARIA attributes.
-   Give reusable components clear inputs, outputs, and documented
    behavior.
-   Avoid building a generic component with many configuration flags
    when a focused component is clearer.
-   Ensure components support keyboard interaction and visible focus
    states.

## 11. Performance

-   Lazy-load features that are not needed at startup.
-   Use `@defer` for suitable expensive or non-critical UI.
-   Use pagination or server-side filtering for large datasets.
-   Use virtual scrolling only when rendering large lists makes it
    necessary.
-   Optimize images and use Angular image optimization features where
    applicable.
-   Avoid expensive template expressions and repeated computation.
-   Use `computed()` for derived Signal state.
-   Avoid unnecessary subscriptions and duplicate API requests.
-   Use `track` with stable identifiers in `@for`.
-   Keep third-party dependencies and initial bundles small.
-   Measure with browser and Angular profiling tools before optimizing.
-   Follow the change-detection model of the installed Angular version.
    Angular 21 uses zoneless change detection by default; do not add
    ZoneJS configuration without a specific compatibility reason.

## 12. Accessibility and Responsive Design

-   Use semantic elements (`button`, `nav`, `main`, `label`, `table`,
    and headings) appropriately.
-   Associate form labels and validation messages with their controls.
-   Ensure all functionality is keyboard accessible.
-   Maintain visible focus indicators.
-   Use sufficient text and UI contrast.
-   Provide meaningful alternative text for informative images.
-   Use ARIA only when native HTML semantics are insufficient.
-   Ensure dialogs manage focus correctly and return focus when closed.
-   Design and test layouts for mobile, tablet, laptop, and desktop.
-   Do not rely on color alone to communicate status.
-   Target WCAG 2.2 AA where practical and appropriate.

## 13. Testing

Test behavior and business outcomes, not implementation details.

### Unit tests

Test services, utilities, validators, and isolated business logic.

### Component tests

Test rendering, user interactions, input/output behavior, and
loading/error states.

### End-to-end tests

Test critical user journeys with a real browser automation tool such as
Playwright.

Recommended scenarios:

-   A feature loads successfully.
-   Search, sorting, and pagination work.
-   Forms reject invalid input.
-   Successful submissions show the expected result.
-   Server validation errors are displayed correctly.
-   Unauthorized users cannot complete protected workflows.
-   Empty, loading, and failure states are usable.

Use the test runner supported by the project's Angular version and
existing setup. Vitest is a suitable option where configured; do not
migrate a working test setup without a clear benefit.

## 14. Code Quality and Team Workflow

-   Use ESLint and consistent formatting.
-   Keep TypeScript and Angular compiler checks enabled.
-   Use meaningful names and small, reviewable changes.
-   Follow the repository's Git branching and commit conventions.
-   Review changes for accessibility, security, performance, and test
    coverage.
-   Run formatting, linting, tests, and production builds before
    merging.
-   Keep dependencies updated deliberately; review breaking changes
    before upgrades.
-   Document non-obvious architectural decisions.
-   Avoid unrelated refactoring in feature work.
-   Do not suppress compiler or lint errors merely to make a build pass.

## 15. Rendering Strategy and SEO

Choose rendering based on the product's needs.

-   Use client-side rendering for authenticated dashboards and internal
    business applications when SEO is not important.
-   Consider prerendering or server-side rendering for public marketing
    pages, content sites, and public product pages.
-   Evaluate SEO, initial load performance, hosting complexity, and
    runtime requirements before choosing SSR.
-   Do not add SSR to an internal application solely because it is
    available.

## 16. Angular + ASP.NET Core Reference Architecture

For applications using Angular with ASP.NET Core Minimal API:

``` text
Angular
  ├── Presentation
  │   ├── Standalone components
  │   ├── Feature pages
  │   └── Shared UI
  ├── Application
  │   ├── Feature services / facades
  │   └── UI state (Signals)
  ├── API communication
  │   ├── HttpClient
  │   └── Interceptors
  └── Routing

ASP.NET Core
  ├── Authentication and authorization
  ├── API endpoints
  ├── Request validation
  ├── Application/business logic
  └── Infrastructure
      ├── Entity Framework Core
      ├── SQL Server
      └── Redis (when needed)
```

Frontend and backend responsibilities:

-   Angular owns presentation, navigation, client-side interaction, and
    user experience.
-   The API owns authorization, authoritative validation, business
    rules, and data access.
-   Define and maintain clear API contracts between the two.
-   Do not duplicate authoritative business rules only in Angular.
-   Keep API errors structured and safe for client consumption.

------------------------------------------------------------------------

## 17. Definition of Done

A feature is ready for review when:

-   [ ] It follows the existing feature-based project structure.
-   [ ] Components have clear, focused responsibilities.
-   [ ] Types and API contracts are defined; avoid `any`.
-   [ ] Loading, empty, success, and error states are handled.
-   [ ] Client and server validation are in place as appropriate.
-   [ ] Backend authorization protects sensitive operations.
-   [ ] The UI is responsive and keyboard accessible.
-   [ ] Important behavior has automated tests.
-   [ ] Linting, tests, and production build pass.
-   [ ] No secrets or sensitive implementation details are exposed.
-   [ ] No unnecessary dependencies or abstractions were introduced.

## 18. Official Documentation

Use official documentation as the source of truth, especially when
Angular APIs or defaults differ between major versions.

-   [Angular Documentation](https://angular.dev/)
-   [Angular Style Guide](https://angular.dev/style-guide)
-   [Angular Best Practices](https://angular.dev/best-practices)
-   [Angular Performance](https://angular.dev/best-practices/performance)
-   [Angular Routing](https://angular.dev/guide/routing)
-   [Angular HTTP](https://angular.dev/guide/http)
-   [Angular Forms](https://angular.dev/guide/forms)
-   [Angular Security](https://angular.dev/best-practices/security)
-   [Angular Accessibility](https://angular.dev/best-practices/a11y)

------------------------------------------------------------------------

## Instructions for AI Coding Assistants

When implementing or modifying this Angular project:

1.  Inspect the existing project structure, Angular version,
    dependencies, and coding conventions before making changes.
2.  Follow these instructions and the conventions already established in
    the repository.
3.  Prefer the smallest complete implementation that solves the
    requirement.
4.  Use APIs supported by the installed Angular version; verify
    version-sensitive features against official documentation.
5.  Do not introduce NgRx, additional UI libraries, new abstractions, or
    dependencies without a concrete need.
6.  Keep components focused and put API communication in typed services.
7.  Use Signals for appropriate UI state and RxJS for asynchronous
    workflows.
8.  Include loading, empty, success, and error handling for user-facing
    operations.
9.  Consider accessibility, responsive behavior, security, and tests in
    every feature.
10. Never weaken validation, authorization, type checking, or tests to
    bypass an issue.
11. Do not make unrelated changes or overwrite existing project
    conventions without explaining why.
12. After implementation, report the files changed, key design
    decisions, and commands/tests run. Clearly identify anything not
    tested or any remaining limitation.
