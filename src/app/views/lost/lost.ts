import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Shown for any URL that does not match a route.
@Component({
  selector: 'bn-lost',
  imports: [RouterLink],
  templateUrl: './lost.html',
  styleUrl: './lost.css',
})
export class PageNotFound {}
