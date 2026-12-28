import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BookStore } from '../../../core/book-store.service';
import { Notifier } from '../../../core/notifier.service';
import { BOOK_CATEGORIES, BookDraft } from '../../../core/book';

// One form for both modes: with a route id it edits an existing book,
// without one it creates a new record. All fields are validated.
@Component({
  selector: 'bn-book-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookFormPage {
  // Filled by withComponentInputBinding when the route has :id.
  readonly id = input<string>();

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly store = inject(BookStore);
  private readonly router = inject(Router);
  private readonly notifier = inject(Notifier);

  readonly categories = BOOK_CATEGORIES;
  readonly saving = signal(false);
  readonly loaded = signal(false);
  readonly editing = computed(() => Boolean(this.id()));

  readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    author: ['', [Validators.required, Validators.minLength(2)]],
    category: ['Fiction', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    copies: [1, [Validators.required, Validators.min(0)]],
    year: [new Date().getFullYear(), [Validators.required, Validators.min(1000), Validators.max(2100)]],
    summary: ['', [Validators.maxLength(400)]],
    imageUrl: ['', [Validators.pattern(/^https?:\/\/.+/i)]],
  });

  constructor() {
    this.store.refresh();

    // When editing, wait for the list to arrive, then fill the form once.
    effect(() => {
      const book = this.store.find(this.id());
      if (book && !this.loaded()) {
        this.form.patchValue({
          title: book.title,
          author: book.author,
          category: book.category,
          price: Number(book.price),
          copies: Number(book.copies),
          year: Number(book.year),
          summary: book.summary,
          imageUrl: book.imageUrl ?? '',
        });
        this.loaded.set(true);
      }
    });
  }

  invalid(control: 'title' | 'author' | 'category' | 'price' | 'copies' | 'year' | 'summary' | 'imageUrl'): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.dirty || c.touched);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notifier.error('Some fields still need attention.');
      return;
    }

    const draft: BookDraft = this.form.getRawValue();
    this.saving.set(true);

    const currentId = this.id();
    const request = currentId
      ? this.store.update(currentId, draft)
      : this.store.create(draft);

    request.subscribe({
      next: saved => {
        this.saving.set(false);
        if (currentId) {
          this.notifier.success(`"${draft.title}" was updated.`);
        } else {
          this.notifier.success(`"${draft.title}" was added to the shelf.`);
        }
        this.store.refresh();
        this.router.navigate(['/shelf', saved.id]);
      },
      error: () => {
        this.saving.set(false);
        this.notifier.error('Saving failed. Make sure the API server is running on port 3200.');
      },
    });
  }
}
