// One record of the library. Matches a single entry inside db.json.
export interface Book {
  id: string | number;
  title: string;
  author: string;
  category: string;
  price: number;
  copies: number;
  year: number;
  summary: string;
  imageUrl?: string;
}

// What the add/edit form actually collects (no id — the server assigns it).
export type BookDraft = Omit<Book, 'id'>;

// Categories shown in the filter dropdown on the shelf and in the book form.
export const BOOK_CATEGORIES: string[] = [
  'Fiction',
  'Self-Help',
  'Technology',
  'Business',
  'History',
  'Science',
  'Biography',
];

// Turns any string (title or id) into a stable hue 0..359 so every book
// gets its own spine colour without storing an image anywhere.
export function hueFrom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  }
  return hash % 360;
}
