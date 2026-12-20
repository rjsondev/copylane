import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EventItem } from '../../../features/events/models/event-item.model';
import { EventCardComponent } from './event-card';

describe('EventCardComponent', () => {
  let fixture: ComponentFixture<EventCardComponent>;

  const event: EventItem = {
    id: 42,
    title: 'Community Conference',
    description: 'A practical community event.',
    content: 'Full event content.',
    imageUrl: 'https://example.com/event.jpg',
    publishedDate: '2026-12-20T11:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventCardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EventCardComponent);
    fixture.componentRef.setInput('event', event);
  });

  it('renders event content', async () => {
    await fixture.whenStable();
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Community Conference');
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('Community Conference');
  });

  it('uses a real anchor for event routing', () => {
    fixture.detectChanges();
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;

    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('/events/42');
    expect(link.textContent?.trim()).toBe('Community Conference');
    expect(fixture.nativeElement.textContent).not.toContain('View event');
  });
});
