import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/home/home.routes').then((module) => module.homeRoutes),
  },
  {
    path: 'events',
    loadChildren: () =>
      import('./features/events/events.routes').then((module) => module.eventsRoutes),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/events/pages/not-found/not-found.component').then(
        (module) => module.NotFoundComponent,
      ),
  },
];
