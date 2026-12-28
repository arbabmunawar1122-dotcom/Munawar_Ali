import { Component, inject } from '@angular/core';
import { Notifier } from '../../core/notifier.service';

// Renders whatever is inside Notifier.toasts as a fixed stack
// in the bottom-right corner of the screen. Click a toast to close it early.
@Component({
  selector: 'bn-toast-stack',
  templateUrl: './toast-stack.html',
  styleUrl: './toast-stack.css',
})
export class ToastStack {
  private readonly notifier = inject(Notifier);

  readonly toasts = this.notifier.toasts;
}
