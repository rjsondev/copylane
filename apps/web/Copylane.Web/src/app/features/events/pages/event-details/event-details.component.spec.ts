import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { EventService } from '../../../../core/services/event.service';
import { EventDetailsComponent } from './event-details.component';

describe('EventDetailsComponent', () => {
  it('shows an invalid ID state for a non-numeric route parameter', async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetailsComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: 'not-a-number' })),
          },
        },
        {
          provide: EventService,
          useValue: { getEventById: () => of(undefined) },
        },
      ],
    }).compileComponents();

    const fixture: ComponentFixture<EventDetailsComponent> =
      TestBed.createComponent(EventDetailsComponent);
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Event not found');
  });
});
