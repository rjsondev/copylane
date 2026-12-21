import { Component, inject } from '@angular/core';

import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-theme-switch',
  imports: [],
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="themeService.theme() === 'dark'"
      [attr.aria-label]="
        themeService.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      "
      (click)="themeService.toggleTheme()"
      class="flex size-9 items-center justify-center rounded-md border border-gh-border-default bg-gh-canvas-default text-gh-text-muted shadow-sm hover:border-gh-accent hover:text-gh-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gh-accent"
    >
      @if (themeService.theme() === 'dark') {
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-4"
        >
          <circle cx="12" cy="12" r="3.5"></circle>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path>
        </svg>
      } @else {
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-4"
        >
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"></path>
        </svg>
      }
    </button>
  `,
})
export class ThemeSwitch {
  protected readonly themeService = inject(ThemeService);
}
