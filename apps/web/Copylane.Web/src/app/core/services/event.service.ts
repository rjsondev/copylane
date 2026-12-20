import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { EVENT_API_BASE_URL } from '../config/event-api.config';
import { DUMMY_EVENTS } from '../../features/events/data/dummy-events';
import { EventItem } from '../../features/events/models/event-item.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiBaseUrl = inject(EVENT_API_BASE_URL);

  getEvents(): Observable<EventItem[]> {
    return of(
      [...DUMMY_EVENTS].sort((left, right) =>
        right.publishedDate.localeCompare(left.publishedDate),
      ),
    );
  }

  getEventById(id: number): Observable<EventItem | undefined> {
    return of(
      [...DUMMY_EVENTS]
        .sort((left, right) => right.publishedDate.localeCompare(left.publishedDate))
        .find((event) => event.id === id),
    );
  }

  getLatestEvent(): Observable<EventItem | undefined> {
    return of(
      [...DUMMY_EVENTS].sort((left, right) =>
        right.publishedDate.localeCompare(left.publishedDate),
      )[0],
    );
  }
}
