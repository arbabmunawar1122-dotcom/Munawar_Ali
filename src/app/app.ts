import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopBar } from './shared/topbar/topbar';
import { SiteFooter } from './shared/footer/footer';
import { ToastStack } from './shared/toast-stack/toast-stack';

// Root shell: sticky navigation on top, routed page in the middle,
// footer at the bottom, floating toast messages above everything.
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TopBar, SiteFooter, ToastStack],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
