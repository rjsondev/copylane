import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { EVENT_API_BASE_URL } from '../config/event-api.config';
import { EventService } from './event.service';

describe('EventService', () => {
  let service: EventService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), { provide: EVENT_API_BASE_URL, useValue: '/api/events' }],
    });
    service = TestBed.inject(EventService);
  });

  it('returns events newest first', async () => {
    const events = await firstValueFrom(service.getEvents());

    expect(events.map((event) => event.id)).toEqual([6, 5, 4, 2, 1, 3]);
  });

  it('returns the latest event', async () => {
    const event = await firstValueFrom(service.getLatestEvent());

    expect(event?.id).toBe(6);
  });

  it('returns event details by id', async () => {
    const event = await firstValueFrom(service.getEventById(2));

    expect(event?.title).toBe('Angular Architecture Forum');
  });

  it('returns undefined for unknown event ids', async () => {
    const event = await firstValueFrom(service.getEventById(-1));

    expect(event).toBeUndefined();
  });
});
