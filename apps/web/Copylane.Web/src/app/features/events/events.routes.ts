import { Routes } from '@angular/router';

export const eventsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/events/events.component').then((module) => module.EventsComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/event-details/event-details.component').then(
        (module) => module.EventDetailsComponent,
      ),
  },
];
