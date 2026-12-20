import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, Observable, of, shareReplay, switchMap, tap } from 'rxjs';

import { EventService } from '../../../../core/services/event.service';
import { EventItem } from '../../models/event-item.model';

@Component({
  selector: 'app-event-details',
  imports: [AsyncPipe, DatePipe, RouterLink],
  templateUrl: './event-details.component.html',
})
export class EventDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly eventService = inject(EventService);

  readonly isLoading = signal(true);
  readonly invalidId = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly event$: Observable<EventItem | undefined> = this.route.paramMap.pipe(
    tap(() => {
      this.isLoading.set(true);
      this.invalidId.set(false);
      this.errorMessage.set(null);
    }),
    map((params) => params.get('id')),
    switchMap((idParam) => {
      const id = Number(idParam);

      if (!idParam || !Number.isInteger(id) || id <= 0) {
        this.isLoading.set(false);
        this.invalidId.set(true);
        return of(undefined);
      }

      return this.eventService.getEventById(id).pipe(
        tap((event) => {
          this.isLoading.set(false);
          this.invalidId.set(false);
          this.errorMessage.set(null);
          if (!event) {
            this.invalidId.set(true);
          }
        }),
        catchError(() => {
          this.isLoading.set(false);
          this.errorMessage.set('The event could not be loaded.');
          return of(undefined);
        }),
      );
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );
}
