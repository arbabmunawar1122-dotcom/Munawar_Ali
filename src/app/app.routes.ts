import { Routes } from '@angular/router';
import { LandingPage } from './views/home/home';
import { AboutPage } from './views/about/about';
import { ContactPage } from './views/contact/contact';
import { FeaturesPage } from './views/features/features';
import { PageNotFound } from './views/lost/lost';
import { ShelfPage } from './views/shelf/shelf';
import { BookFormPage } from './views/shelf/book-form/book-form';
import { BookDetailPage } from './views/shelf/book-page/book-page';
import { LoginPage } from './views/auth/login';
import { RegisterPage } from './views/auth/register';
import { AdminPage } from './views/admin/admin';
import { adminGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', component: LandingPage, title: 'BookNest — A quiet home for your books' },
  { path: 'login', component: LoginPage, title: 'Sign in — BookNest' },
  { path: 'register', component: RegisterPage, title: 'Create account — BookNest' },
  { path: 'admin', component: AdminPage, canActivate: [adminGuard], title: 'Admin dashboard — BookNest' },
  { path: 'shelf', component: ShelfPage, title: 'The Shelf — BookNest' },
  { path: 'shelf/new', component: BookFormPage, canActivate: [adminGuard], title: 'Add a book — BookNest' },
  { path: 'shelf/:id/edit', component: BookFormPage, canActivate: [adminGuard], title: 'Edit book — BookNest' },
  { path: 'shelf/:id', component: BookDetailPage, title: 'Book details — BookNest' },
  { path: 'about', component: AboutPage, title: 'About — BookNest' },
  { path: 'contact', component: ContactPage, title: 'Contact — BookNest' },
  { path: 'features', component: FeaturesPage, title: 'Features — BookNest' },
  { path: '**', component: PageNotFound, title: 'Page not found — BookNest' },
];
