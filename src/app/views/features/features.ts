import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Feature {
  icon: string;
  title: string;
  text: string;
}

// Marketing-style grid explaining what the app can do.
@Component({
  selector: 'bn-features',
  imports: [RouterLink],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class FeaturesPage {
  readonly items: Feature[] = [
    {
      icon: 'floppy',
      title: 'Permanent storage',
      text: 'Books are saved to a database file on disk through a REST API. Refresh, reboot, reopen — records stay exactly where you put them.',
    },
    {
      icon: 'search',
      title: 'Instant search',
      text: 'Type a few letters on the shelf page and the grid narrows by title or author as you type. No reload, no waiting.',
    },
    {
      icon: 'tags',
      title: 'Category filter',
      text: 'Every book carries a category — Fiction, Technology, Self-Help and more — and the filter dropdown slices the shelf by it.',
    },
    {
      icon: 'pencil',
      title: 'Add and edit',
      text: 'One validated reactive form handles both creating and editing, so fixing a typo in a price takes seconds.',
    },
    {
      icon: 'shield',
      title: 'Delete protection',
      text: 'Removing a book always asks first. A small dialog shows exactly what you are about to delete before the record is gone.',
    },
    {
      icon: 'bell',
      title: 'Quiet notifications',
      text: 'Actions finish with a small toast in the corner of the screen — no browser alert boxes, no interrupted scrolling.',
    },
  ];
}
