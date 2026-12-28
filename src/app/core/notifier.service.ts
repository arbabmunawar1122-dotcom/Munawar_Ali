import { Injectable, signal } from '@angular/core';

export type ToastKind = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  kind: ToastKind;
  text: string;
}

// Tiny notification service. Anything in the app can call success()/error()
// and a small message appears in the corner of the screen for a few seconds.
@Injectable({ providedIn: 'root' })
export class Notifier {
  private nextId = 1;
  private readonly closed = new Set<number>();

  readonly toasts = signal<Toast[]>([]);

  success(text: string): void {
    this.push('success', text);
  }

  error(text: string): void {
    this.push('error', text);
  }

  info(text: string): void {
    this.push('info', text);
  }

  dismiss(id: number): void {
    if (this.closed.has(id)) {
      return;
    }
    this.closed.add(id);
    this.toasts.update(list => list.filter(t => t.id !== id));
  }

  private push(kind: ToastKind, text: string): void {
    const toast: Toast = { id: this.nextId++, kind, text };
    this.toasts.update(list => [...list, toast]);
    // Auto-hide after a moment; dismiss() is guarded so a manual close
    // followed by the timer cannot remove someone else's toast.
    setTimeout(() => this.dismiss(toast.id), 3800);
  }
}
