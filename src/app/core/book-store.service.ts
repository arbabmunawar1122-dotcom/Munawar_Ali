import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book, BookDraft } from './book';

// All HTTP calls go through the /api prefix; the dev proxy forwards it to
// json-server on http://localhost:3200, which stores everything in db.json.
const API_URL = '/api/books';

@Injectable({ providedIn: 'root' })
export class BookStore {
  private readonly http = inject(HttpClient);

  readonly books = signal<Book[]>([]);
  readonly loading = signal(false);

  // GET /api/books — fills the local signal cache used by every page.
  refresh(): void {
    this.loading.set(true);
    this.http.get<Book[]>(API_URL).subscribe({
      next: list => {
        this.books.set(list ?? []);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  find(id: string | number | undefined): Book | undefined {
    if (id === undefined || id === null || id === '') {
      return undefined;
    }
    const wanted = String(id);
    return this.books().find(b => String(b.id) === wanted);
  }

  // POST /api/books
  create(draft: BookDraft): Observable<Book> {
    return this.http.post<Book>(API_URL, draft);
  }

  // PUT /api/books/:id — json-server replaces the whole record, so the id
  // is included in the body.
  update(id: string | number, draft: BookDraft): Observable<Book> {
    return this.http.put<Book>(`${API_URL}/${id}`, { ...draft, id });
  }

  // DELETE /api/books/:id
  remove(id: string | number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }
}
