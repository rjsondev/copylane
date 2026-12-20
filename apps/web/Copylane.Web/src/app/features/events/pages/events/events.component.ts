import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { catchError, Observable, of, shareReplay, tap } from 'rxjs';

import { EventService } from '../../../../core/services/event.service';
import { EventCardComponent } from '../../../../shared/components/event-card/event-card';
import { EventItem } from '../../models/event-item.model';

@Component({
  selector: 'app-events',
  imports: [AsyncPipe, EventCardComponent],
  templateUrl: './events.component.html',
})
export class EventsComponent {
  private readonly eventService = inject(EventService);

  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);

  readonly events$: Observable<EventItem[] | null> = this.eventService.getEvents().pipe(
    tap(() => {
      this.isLoading.set(false);
      this.errorMessage.set(null);
    }),
    catchError(() => {
      this.isLoading.set(false);
      this.errorMessage.set('Events could not be loaded.');
      return of(null);
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );
}
