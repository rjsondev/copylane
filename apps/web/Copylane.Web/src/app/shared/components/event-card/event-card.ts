import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EventItem } from '../../../features/events/models/event-item.model';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe],
  templateUrl: './event-card.html',
})
export class EventCardComponent {
  readonly event = input.required<EventItem>();
}
