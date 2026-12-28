import { Component, OnInit, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookStore } from '../../core/book-store.service';
import { AuthService } from '../../core/auth.service';

@Component({selector:'bn-admin',standalone:true,imports:[DecimalPipe,RouterLink],templateUrl:'./admin.html',styleUrl:'./admin.css'})
export class AdminPage implements OnInit {
  readonly store=inject(BookStore); readonly auth=inject(AuthService);
  readonly books=this.store.books; readonly totalBooks=computed(()=>this.books().length);
  readonly totalCopies=computed(()=>this.books().reduce((s,b)=>s+(Number(b.copies)||0),0));
  readonly categories=computed(()=>new Set(this.books().map(b=>b.category)).size);
  readonly totalValue=computed(()=>this.books().reduce((s,b)=>s+(Number(b.price)||0)*(Number(b.copies)||0),0));
  ngOnInit():void{this.store.refresh();}
}
