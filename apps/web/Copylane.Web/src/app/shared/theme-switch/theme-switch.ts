import { Component, inject } from '@angular/core';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-theme-switch',
  imports: [],
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="themeService.theme() === 'dark'"
      [attr.aria-label]="themeService.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
      (click)="themeService.toggleTheme()"
      class="flex min-h-9 items-center gap-2 rounded-md border border-gh-border-default bg-gh-canvas-default px-3 py-1.5 text-sm font-medium text-gh-text-default shadow-sm hover:border-gh-accent hover:text-gh-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gh-accent"
    >
      @if (themeService.theme() === 'dark') {
        <span aria-hidden="true">Dark</span>
      } @else {
        <span aria-hidden="true">Light</span>
      }
      <span
        aria-hidden="true"
        class="relative h-5 w-9 rounded-full bg-gh-border-default transition-colors"
        [class.bg-gh-accent]="themeService.theme() === 'dark'"
      >
        <span
          class="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform"
          [class.translate-x-4]="themeService.theme() === 'dark'"
        ></span>
      </span>
    </button>
  `
})
export class ThemeSwitch {
  protected readonly themeService = inject(ThemeService);
}
