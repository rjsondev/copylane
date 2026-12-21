import { EventItem } from '../models/event-item.model';

export const DUMMY_EVENTS: readonly EventItem[] = [
  {
    id: 1,
    title: 'Design Systems in Practice',
    description: 'A practical afternoon for teams building consistent, accessible products.',
    content:
      'Join product designers and frontend engineers for a working session on design systems that scale. The program covers token strategy, accessible component APIs, documentation habits, and collaboration between design and engineering. Attendees will leave with a repeatable framework for evolving a shared design system.',
    imageUrl:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80',
    publishedDate: '2026-10-18T09:00:00Z',
  },
  {
    id: 2,
    title: 'Angular Architecture Forum',
    description: 'Focused talks on maintainable Angular applications and modern RxJS patterns.',
    content:
      'This community forum brings together Angular engineers to discuss feature boundaries, standalone components, signal-based state, and maintainable data services. Sessions include live architecture reviews and an open discussion with experienced platform teams.',
    imageUrl:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    publishedDate: '2026-11-12T10:30:00Z',
  },
  {
    id: 3,
    title: 'Product Engineering Meetup',
    description: 'An evening of candid conversations about shipping useful software.',
    content:
      'Meet local product engineers for short talks and roundtable discussions on delivery, observability, and product discovery. The meetup is designed for people who want practical lessons from teams shipping real software rather than theoretical presentations.',
    imageUrl:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    publishedDate: '2026-09-24T18:00:00Z',
  },
  {
    id: 4,
    title: 'Future of Work Technology Expo',
    description: 'Explore tools and ideas changing how distributed teams collaborate.',
    content:
      'The expo features demonstrations from companies and independent builders creating better tools for distributed work. Visitors can explore collaborative workflows, secure team environments, accessibility tools, and research on sustainable remote collaboration.',
    imageUrl:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
    publishedDate: '2026-12-03T08:30:00Z',
  },
  {
    id: 5,
    title: 'Winter Community Hack Day',
    description: 'A welcoming one-day build event for makers, students, and mentors.',
    content:
      'Build a useful community project, meet experienced mentors, and learn in a friendly, inclusive environment. Teams can work on web, mobile, or data ideas, with beginner-friendly workshops available throughout the day and short demos at the close.',
    imageUrl:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    publishedDate: '2026-12-14T09:30:00Z',
  },
  {
    id: 6,
    title: 'Frontend Accessibility Day',
    description: 'Hands-on guidance for creating inclusive interfaces across the web.',
    content:
      'Frontend Accessibility Day combines workshops and practical reviews covering keyboard navigation, screen readers, focus management, color contrast, and accessible motion. Bring a component or workflow and learn how to improve it with established accessibility practices.',
    imageUrl:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    publishedDate: '2026-12-20T11:00:00Z',
  },
];
