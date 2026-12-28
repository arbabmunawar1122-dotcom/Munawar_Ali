import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth.service';
@Component({ selector:'bn-topbar', imports:[RouterLink,RouterLinkActive], templateUrl:'./topbar.html', styleUrl:'./topbar.css' })
export class TopBar { readonly auth=inject(AuthService); }
