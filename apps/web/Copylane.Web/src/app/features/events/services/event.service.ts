import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { DUMMY_EVENTS } from '../data/dummy-events';
import { EventItem } from '../models/event-item.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  readonly eventApiBaseUrl = environment.eventApiBaseUrl;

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
