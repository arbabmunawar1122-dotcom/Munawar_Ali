import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({ selector:'bn-register', standalone:true, imports:[FormsModule,RouterLink], templateUrl:'./register.html', styleUrl:'./auth.css' })
export class RegisterPage {
  private auth=inject(AuthService); private router=inject(Router);
  name=''; email=''; password=''; confirm=''; error=signal('');
  submit():void { if(this.password.length<6){this.error.set('Password must contain at least 6 characters.');return;} if(this.password!==this.confirm){this.error.set('Passwords do not match.');return;} const result=this.auth.register(this.name.trim(),this.email.trim(),this.password); if(!result.ok){this.error.set(result.message);return;} this.router.navigate(['/shelf']); }
}
