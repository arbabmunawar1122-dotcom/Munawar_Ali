import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookStore } from '../../core/book-store.service';
import { hueFrom } from '../../core/book';

// Landing page: hero banner, live stats from the database and
// the three most recently added books as a teaser shelf.
@Component({
  selector: 'bn-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class LandingPage implements OnInit {
  private readonly store = inject(BookStore);

  readonly loading = this.store.loading;

  readonly totalBooks = computed(() => this.store.books().length);
  readonly totalCopies = computed(() =>
    this.store.books().reduce((sum, b) => sum + (Number(b.copies) || 0), 0)
  );
  readonly totalCategories = computed(
    () => new Set(this.store.books().map(b => b.category)).size
  );
  readonly featured = computed(() => this.store.books().slice(0, 3));

  hue(seed: string): number {
    return hueFrom(seed);
  }

  ngOnInit(): void {
    this.store.refresh();
  }
}
