import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookStore } from '../../core/book-store.service';
import { Notifier } from '../../core/notifier.service';
import { BOOK_CATEGORIES, Book, hueFrom } from '../../core/book';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { AuthService } from '../../core/auth.service';

// The shelf: every book in the database as a spine card, with live search,
// a category filter and delete-with-confirmation.
@Component({
  selector: 'bn-shelf',
  imports: [RouterLink, DecimalPipe, ConfirmDialog],
  templateUrl: './shelf.html',
  styleUrl: './shelf.css',
})
export class ShelfPage implements OnInit {
  private readonly store = inject(BookStore);
  private readonly notifier = inject(Notifier);
  readonly auth = inject(AuthService);

  readonly loading = this.store.loading;
  readonly categories = BOOK_CATEGORIES;

  readonly query = signal('');
  readonly category = signal('All');

  // Books that survive both filters, recalculated automatically.
  readonly visible = computed(() => {
    const needle = this.query().trim().toLowerCase();
    const cat = this.category();
    return this.store.books().filter(b => {
      const matchesText =
        !needle ||
        b.title.toLowerCase().includes(needle) ||
        b.author.toLowerCase().includes(needle);
      const matchesCat = cat === 'All' || b.category === cat;
      return matchesText && matchesCat;
    });
  });

  // Delete confirmation state.
  readonly pending = signal<Book | null>(null);
  readonly pendingMessage = computed(() => {
    const book = this.pending();
    return book
      ? `You are about to delete “${book.title}” permanently. This cannot be undone.`
      : '';
  });

  hue(seed: string): number {
    return hueFrom(seed);
  }

  ngOnInit(): void {
    this.store.refresh();
  }

  askToDelete(book: Book): void {
    this.pending.set(book);
  }

  closeDialog(): void {
    this.pending.set(null);
  }

  confirmDelete(): void {
    const book = this.pending();
    if (!book) {
      return;
    }
    this.store.remove(book.id).subscribe({
      next: () => {
        this.pending.set(null);
        this.notifier.success(`"${book.title}" was removed from the shelf.`);
        this.store.refresh();
      },
      error: () => {
        this.pending.set(null);
        this.notifier.error('Could not delete the book. Is the API server running?');
      },
    });
  }
}
