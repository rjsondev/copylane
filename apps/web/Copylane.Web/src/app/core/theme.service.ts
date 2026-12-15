import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storageKey = 'copylane-theme';

  readonly theme = signal<ThemeMode>(this.resolveInitialTheme());

  constructor() {
    this.applyTheme(this.theme());
  }

  toggleTheme(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: ThemeMode): void {
    this.theme.set(theme);
    this.applyTheme(theme);
  }

  private applyTheme(theme: ThemeMode): void {
    this.document.documentElement.classList.toggle('dark', theme === 'dark');
    this.document.defaultView?.localStorage.setItem(this.storageKey, theme);
  }

  private resolveInitialTheme(): ThemeMode {
    const defaultView = this.document.defaultView;
    const savedTheme = defaultView?.localStorage.getItem(this.storageKey);

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }

    if (defaultView && typeof defaultView.matchMedia === 'function') {
      return defaultView.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }

    return 'light';
  }
}
