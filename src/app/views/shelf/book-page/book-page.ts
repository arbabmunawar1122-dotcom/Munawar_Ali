import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { BookStore } from '../../../core/book-store.service';
import { Notifier } from '../../../core/notifier.service';
import { hueFrom } from '../../../core/book';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';

// Full record view for one book, with edit and delete actions.
@Component({
  selector: 'bn-book-page',
  imports: [RouterLink, DecimalPipe, ConfirmDialog],
  templateUrl: './book-page.html',
  styleUrl: './book-page.css',
})
export class BookDetailPage implements OnInit {
  // Route parameter :id arrives through withComponentInputBinding.
  readonly id = input<string>();

  private readonly store = inject(BookStore);
  private readonly router = inject(Router);
  private readonly notifier = inject(Notifier);

  readonly confirming = signal(false);

  readonly book = computed(() => this.store.find(this.id()));

  readonly hue = computed(() => hueFrom(String(this.book()?.title ?? 'x')));

  ngOnInit(): void {
    // Handles a direct visit to /shelf/7 before any list was loaded.
    if (!this.book()) {
      this.store.refresh();
    }
  }

  remove(): void {
    const book = this.book();
    if (!book) {
      return;
    }
    this.store.remove(book.id).subscribe({
      next: () => {
        this.notifier.success(`"${book.title}" was removed from the shelf.`);
        this.store.refresh();
        this.router.navigate(['/shelf']);
      },
      error: () => {
        this.notifier.error('Could not delete the book. Is the API server running?');
      },
    });
  }
}
