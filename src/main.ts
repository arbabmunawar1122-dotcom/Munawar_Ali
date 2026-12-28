import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Boot the Angular app, then let the inline preloader in index.html play its
// exit animation once bootstrap has finished (and its intro had time to shine).
const loader = document.getElementById('bn-loader');

function hideLoader(): void {
  document.body.classList.remove('bn-booting');
  if (!loader || loader.classList.contains('bn-loader--done')) return;
  loader.classList.add('bn-loader--done');
  // Remove from the DOM after the fade-out transition has finished.
  window.setTimeout(() => loader.remove(), 800);
}

const MIN_INTRO_MS = 1600; // let the opening animation play even on a fast load
const startedAt = Date.now();
const safetyTimer = window.setTimeout(hideLoader, 9000); // never trap the user
const introDone = new Promise<void>(resolve =>
  window.setTimeout(resolve, Math.max(0, MIN_INTRO_MS - (Date.now() - startedAt)))
);

bootstrapApplication(App, appConfig)
  .then(() => introDone.then(() => { window.clearTimeout(safetyTimer); hideLoader(); }))
  .catch(err => { console.error(err); window.clearTimeout(safetyTimer); hideLoader(); });
