import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Boot the Angular app, then dismiss the inline preloader as soon as it is ready.
const loader = document.getElementById('bn-loader');

function hideLoader(): void {
  document.body.classList.remove('bn-booting');
  if (!loader || loader.classList.contains('bn-loader--done')) return;
  loader.classList.add('bn-loader--done');
  // Remove from the DOM after the fade-out transition has finished.
  window.setTimeout(() => loader.remove(), 800);
}

const safetyTimer = window.setTimeout(hideLoader, 9000); // never trap the user

bootstrapApplication(App, appConfig)
  .then(() => { window.clearTimeout(safetyTimer); hideLoader(); })
  .catch(err => { console.error(err); window.clearTimeout(safetyTimer); hideLoader(); });
