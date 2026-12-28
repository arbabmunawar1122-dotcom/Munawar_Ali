import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Site-wide footer with quick links and a short tech note.
@Component({
  selector: 'bn-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class SiteFooter {
  readonly year = new Date().getFullYear();
}
