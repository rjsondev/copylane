import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { EventService } from '../../../../core/services/event.service';
import { EventsComponent } from './events.component';

describe('EventsComponent', () => {
  let fixture: ComponentFixture<EventsComponent>;

  async function createComponent(events: unknown = []) {
    const eventService = {
      getEvents: () => (events instanceof Error ? throwError(() => events) : of(events)),
    };

    await TestBed.configureTestingModule({
      imports: [EventsComponent],
      providers: [provideRouter([]), { provide: EventService, useValue: eventService }],
    }).compileComponents();

    fixture = TestBed.createComponent(EventsComponent);
  }

  it('shows an empty state when no events are available', async () => {
    await createComponent([]);
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'No published events are available',
    );
  });

  it('shows an error state when events fail to load', async () => {
    await createComponent(new Error('load failed'));
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Events could not be loaded',
    );
  });
});
