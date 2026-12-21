# Angular Practices in the Latest Copylane Changes

**Learning Guide**  
Copylane Angular 21 / TypeScript 5.9 / Tailwind CSS 4  
Updated 20 December 2026

## Study Map

1. Application shell
2. Feature-oriented structure
3. Standalone components
4. Dependency injection
5. Typed routing
6. Lazy loading
7. Signals for UI state
8. RxJS for data flow
9. Modern template syntax
10. Theme and Tailwind
11. Loading and error states
12. Accessibility
13. Testing
14. Current architectural caveat

## What Changed

The latest changes turn the frontend from a minimal theme demonstration into a routed application. It now includes a Home page, an Events list, event details, navigation, a footer, a theme switch, typed data contracts, and focused tests.

| Old direction | New direction |
| --- | --- |
| A title and theme switch with a mostly empty root template | A lazy-routed dashboard with reusable components and feature-specific pages |

---

## 1. Application Shell

The root component composes the application's high-level layout:

```html
<app-navbar />
<router-outlet />
<app-footer />
```

The shell does not contain Home or Events content, and it does not hold business logic.

### Practices demonstrated

- Keep a root component small.
- Compose reusable layout components.
- Let Angular Router select feature content.

---

## 2. Feature-Oriented Structure

```text
core/
  config/
  services/
  theme.service.ts

features/
  home/
  events/
    data/
    models/
    pages/

shared/
  components/
    navbar/
    footer/
    event-card/
```

| Area | Purpose |
| --- | --- |
| `core` | Application-wide infrastructure such as theme, HTTP services, and configuration |
| `features` | Domain and route-specific behavior such as Home and Events |
| `shared` | Reusable presentation components such as navbar, footer, and event card |

> Feature-specific code remains in its feature. Shared code is genuinely reusable rather than used merely as a common folder.

---

## 3. Standalone Components

Components use Angular's standalone model and declare their dependencies directly in `@Component` metadata:

```typescript
@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe],
  templateUrl: './event-card.html',
})
export class EventCardComponent {}
```

### Learning points

- Import only directives, pipes, and components used by the template.
- Use descriptive custom element selectors.
- Keep each component focused on one responsibility.
- Standalone components do not require an NgModule declaration.

---

## 4. Dependency Injection and `inject()`

Components and services use Angular's `inject()` function:

```typescript
private readonly eventService = inject(EventService);
private readonly route = inject(ActivatedRoute);
```

Root-provided services are shared application dependencies:

```typescript
@Injectable({ providedIn: 'root' })
export class EventService {}
```

### InjectionToken for configuration

The events API path is registered with an `InjectionToken` rather than hard-coded throughout the service:

```typescript
export const EVENT_API_BASE_URL =
  new InjectionToken<string>('EVENT_API_BASE_URL');
```

```typescript
{
  provide: EVENT_API_BASE_URL,
  useValue: '/api/events',
}
```

This makes configuration configurable and testable.

---

## 5. Routing and Lazy Loading

| URL | Loading method | Destination |
| --- | --- | --- |
| `/` | `loadComponent` | `HomeComponent` |
| `/events` | `loadChildren` | Events feature routes |
| Any unknown URL | `loadComponent` | `NotFoundComponent` |

Example route:

```typescript
{
  path: 'events',
  loadChildren: () =>
    import('./features/events/events.routes')
      .then((module) => module.eventsRoutes),
}
```

Angular downloads feature code only when the route is requested. This reduces startup JavaScript for features that are not immediately needed.

---

## 6. Typed Models and Required Inputs

Event data is represented by an interface:

```typescript
export interface EventItem {
  id: number;
  title: string;
  description: string;
  content: string;
  imageUrl: string;
  publishedDate: string;
}
```

The event card receives a required, typed signal input:

```typescript
readonly event = input.required<EventItem>();
```

### Benefits

- Property names and types are checked by the compiler.
- Missing required inputs can be detected in tests or development.
- The data shape is reusable across components and services.
- Unsafe `any` usage is avoided.

---

## 7. Signals for Component UI State

Signals are used for local state read by templates:

```typescript
readonly isLoading = signal(true);
readonly errorMessage = signal<string | null>(null);
readonly invalidId = signal(false);
```

Update state with `set()`:

```typescript
this.isLoading.set(false);
```

Read it in a template with `()`:

```html
@if (isLoading()) {
  Loading event...
}
```

### Appropriate signal uses

- Loading flags
- Error messages
- Selected items
- Validation state
- Filter and toggle state

The application keeps HTTP streams as observables rather than converting every observable to a signal. Signals suit synchronous UI state; observables suit HTTP streams and event workflows.

---

## 8. RxJS for Data Flow

Components expose observable streams for the template.

| Operator | Role |
| --- | --- |
| `tap` | Updates loading, success, or validation state as a side effect |
| `catchError` | Converts failed requests into safe UI fallbacks |
| `shareReplay` | Shares one result across subscribers and retains the latest result |
| `map` | Extracts or transforms route parameters |
| `switchMap` | Cancels or replaces detail requests when the route parameter changes |

### AsyncPipe

`AsyncPipe` subscribes and cleans up an observable automatically:

```html
@if (event$ | async; as event) {
  {{ event.title }}
}
```

This avoids manual subscription management for read-only HTTP streams.

---

## 9. Route Detail Pattern

Event details respond to route parameter changes rather than reading the ID once:

```typescript
this.route.paramMap.pipe(
  map((params) => params.get('id')),
  switchMap((idParam) => {
    // Validate the ID.
    // Call EventService when valid.
  }),
);
```

### Validation sequence

1. Read the route parameter.
2. Convert it to a number.
3. Reject missing, fractional, or non-positive IDs.
4. Set the invalid-ID state.
5. Otherwise request the event through `EventService`.

---

## 10. Modern Template Control Flow

Templates use Angular's modern syntax:

```html
@if (events$ | async; as events) {
  @if (events.length > 0) {
    @for (event of events; track event.id) {
      <app-event-card [event]="event" />
    }
  } @else {
    No published events...
  }
}
```

### Why `track event.id` matters

Angular uses the track expression as each item's identity. Stable IDs let Angular reuse DOM elements and preserve internal state when data changes.

Use a unique database ID or immutable key. Avoid an array index when items can be inserted, removed, or reordered.

---

## 11. RouterLink and Active Navigation

Internal navigation uses `RouterLink`:

```html
<a routerLink="/events" routerLinkActive="active">
  Events
</a>
```

`routerLinkActive` adds classes while the route is active. `exact: true` prevents the Home route from remaining active for child routes.

### Benefits

- Preserves Angular Router behavior and deep links.
- Generates real `<a>` elements with real `href` values.
- Supports opening links in new tabs and normal browser behavior.

---

## 12. Theme and Tailwind

The theme service:

1. Restores a saved choice.
2. Falls back to the system's `prefers-color-scheme`.
3. Defaults to light mode when no preference is available.
4. Adds or removes the `.dark` class on `document.documentElement`.

```typescript
this.document.documentElement.classList.toggle(
  'dark',
  theme === 'dark',
);
```

### GitHub-like design tokens

| Token | Role |
| --- | --- |
| `gh-canvas-default` | Page and control surface background |
| `gh-canvas-subtle` | Cards and secondary surfaces |
| `gh-border-default` | Borders and dividers |
| `gh-text-default` | Primary content text |
| `gh-text-muted` | Metadata and helper text |
| `gh-accent` | Links, focus, and primary actions |

The application uses Tailwind utility classes and theme tokens instead of adding a separate styling system.

---

## 13. Loading, Empty, Success, and Failure States

The UI explicitly handles these outcomes:

- **Loading:** `role="status"` and a loading message.
- **Success:** Event cards or event details.
- **Empty:** Explanation that no published events exist.
- **Failure:** `role="alert"` and a safe user-facing message.

The application reports messages such as "Events could not be loaded." It does not expose stack traces or backend implementation details.

---

## 14. Accessibility

- Uses semantic `header`, `nav`, `main`, `article`, and `footer` elements.
- Uses `aria-labelledby` to connect sections to headings.
- Uses `aria-label` for primary navigation and the theme control.
- Uses `role="switch"` and `aria-checked` for the theme control.
- Provides meaningful alternative text for informative images.
- Retains visible accent focus outlines.
- Uses `role="status"` for loading and `role="alert"` for errors.

Semantic HTML is used before ARIA, and status is communicated through text as well as visual styling.

---

## 15. Testing Practices

Tests use Angular TestBed, Vitest globals, component fixtures, and mocked services.

### What is tested

- Root navigation and theme controls.
- Logos and footer content.
- Empty event lists.
- Event load failures.
- Invalid route IDs.
- Event-card content and real generated href values.
- Sorting newest first.
- Detail lookup behavior.
- Unknown event IDs.

Example component service mock:

```typescript
{
  provide: EventService,
  useValue: {
    getEvents: () =>
      events instanceof Error
        ? throwError(() => events)
        : of(events),
  },
}
```

Mocking the service isolates component behavior and enables success and failure scenarios without a real backend.

---

## 16. Current Architectural Caveat

`EventService` currently mixes HTTP-ready infrastructure with a local dummy-data implementation.

It injects `HttpClient` and a base URL, but the methods return `DUMMY_EVENTS` through `of(...)`:

```typescript
getEvents(): Observable<EventItem[]> {
  return of([...DUMMY_EVENTS].sort(...));
}
```

This is a good seam: when the real API is ready, replace the `of(...)` implementations with typed `HttpClient` calls while preserving component and observable contracts.

---

## Quick Recap

| Area | Practice |
| --- | --- |
| Architecture | `core` / `features` / `shared` separation |
| Components | Standalone and focused |
| State | Signals for UI state |
| Async data | RxJS observables and `AsyncPipe` |
| Routing | Lazy-loaded feature routes |
| Types | Typed models and required inputs |
| Styling | Tailwind utilities and theme tokens |
| Quality | Loading states, errors, accessibility, and behavior tests |

## Suggested Learning Exercises

1. Add a search filter and manage it with a signal.
2. Add a Reactive Form for creating an event.
3. Replace dummy data with `HttpClient.get<EventItem[]>(...)`.
4. Add a 404 test for an unknown event ID.
5. Test route parameter cancellation during rapid navigation.
6. Verify the page at mobile, tablet, and desktop widths.
