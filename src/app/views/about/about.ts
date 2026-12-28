import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Short static page describing the project and how it works.
@Component({
  selector: 'bn-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutPage {}
