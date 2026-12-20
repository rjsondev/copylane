import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catchError, Observable, of, shareReplay, tap } from 'rxjs';

import { EventService } from '../../core/services/event.service';
import { EventItem } from '../events/models/event-item.model';

@Component({
  selector: 'app-home',
  imports: [AsyncPipe, DatePipe, RouterLink],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  private readonly eventService = inject(EventService);

  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);

  readonly latestEvent$: Observable<EventItem | undefined> = this.eventService
    .getLatestEvent()
    .pipe(
      tap(() => {
        this.isLoading.set(false);
        this.errorMessage.set(null);
      }),
      catchError(() => {
        this.isLoading.set(false);
        this.errorMessage.set('The latest event could not be loaded.');
        return of(undefined);
      }),
      shareReplay({ bufferSize: 1, refCount: true }),
    );
}
