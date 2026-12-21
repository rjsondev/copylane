import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render primary navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-navbar nav')?.textContent).toContain('Home');
    expect(compiled.querySelector('app-navbar nav')?.textContent).toContain('Events');
  });

  it('should render the theme switch', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const themeSwitch = compiled.querySelector('app-theme-switch button[role="switch"]');
    expect(themeSwitch).toBeTruthy();
    expect(themeSwitch?.querySelector('svg')).toBeTruthy();
    expect(themeSwitch?.textContent?.trim()).toBe('');
  });

  it('should render the Copylane light and dark logos and footer text', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const lightLogo = compiled.querySelector('app-navbar img[src="/copylane_title_light.jpg"]');
    const darkLogo = compiled.querySelector('app-navbar img[src="/copylane_title_dark.png"]');

    expect(lightLogo).toBeTruthy();
    expect(darkLogo).toBeTruthy();
    expect(compiled.querySelector('app-footer')?.textContent).toContain(
      '© 2026 Copylane. All rights reserved.',
    );
  });
});
