import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Notifier } from '../../core/notifier.service';

// Contact page with a validated form. The submit is local: it shows a
// confirmation toast and clears the form (no mail server in a class project).
@Component({
  selector: 'bn-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly notifier = inject(Notifier);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    topic: ['General question'],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  readonly sent = false;

  hasError(control: 'name' | 'email' | 'message'): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.dirty || c.touched);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notifier.error('Please fix the highlighted fields first.');
      return;
    }
    this.notifier.success('Message sent — we will reply within a day or two.');
    this.form.reset({ name: '', email: '', topic: 'General question', message: '' });
  }
}
