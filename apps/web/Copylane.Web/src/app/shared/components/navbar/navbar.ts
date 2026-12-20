import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { ThemeSwitch } from '../../theme-switch/theme-switch';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ThemeSwitch],
  templateUrl: './navbar.html',
})
export class NavbarComponent {}
