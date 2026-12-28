import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface AppUser { name: string; email: string; role: 'admin' | 'user'; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly current = signal<AppUser | null>(this.readUser());
  readonly user = this.current.asReadonly();
  readonly isLoggedIn = computed(() => this.current() !== null);
  readonly isAdmin = computed(() => this.current()?.role === 'admin');

  constructor(private router: Router) {}

  private readUser(): AppUser | null {
    try { const raw = localStorage.getItem('booknest_user'); return raw ? JSON.parse(raw) as AppUser : null; }
    catch { return null; }
  }

  register(name: string, email: string, password: string): { ok: boolean; message: string } {
    const users = this.readUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) return { ok: false, message: 'This email is already registered.' };
    users.push({ name, email, password, role: 'user' });
    localStorage.setItem('booknest_users', JSON.stringify(users));
    this.setSession({ name, email, role: 'user' });
    return { ok: true, message: 'Your account has been created.' };
  }

  login(email: string, password: string): { ok: boolean; message: string } {
    if (email.toLowerCase() === 'admin@booknest.com' && password === 'Admin@123') {
      this.setSession({ name: 'BookNest Admin', email, role: 'admin' });
      return { ok: true, message: 'Welcome to the admin dashboard.' };
    }
    const user = this.readUsers().find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, message: 'Email or password is incorrect.' };
    this.setSession({ name: user.name, email: user.email, role: 'user' });
    return { ok: true, message: 'You are now signed in.' };
  }

  logout(): void { localStorage.removeItem('booknest_user'); this.current.set(null); this.router.navigate(['/login']); }
  private setSession(user: AppUser): void { localStorage.setItem('booknest_user', JSON.stringify(user)); this.current.set(user); }
  private readUsers(): Array<{name:string;email:string;password:string;role:string}> {
    try { return JSON.parse(localStorage.getItem('booknest_users') || '[]'); } catch { return []; }
  }
}
