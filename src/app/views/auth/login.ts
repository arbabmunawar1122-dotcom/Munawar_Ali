import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({ selector:'bn-login', standalone:true, imports:[FormsModule,RouterLink], templateUrl:'./login.html', styleUrl:'./auth.css' })
export class LoginPage {
  private auth=inject(AuthService); private router=inject(Router);
  email=''; password=''; error=signal('');
  submit():void { const result=this.auth.login(this.email.trim(),this.password); if(!result.ok){this.error.set(result.message);return;} this.router.navigate([this.auth.isAdmin()?'/admin':'/shelf']); }
}
