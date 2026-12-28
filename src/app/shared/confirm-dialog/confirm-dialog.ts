import { Component, input, output } from '@angular/core';

// Small confirmation dialog used before destructive actions (deleting a book).
// The parent controls visibility with the `open` input and reacts to the
// confirmed / cancelled outputs.
@Component({
  selector: 'bn-confirm-dialog',
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.css',
})
export class ConfirmDialog {
  readonly open = input(false);
  readonly heading = input('Are you sure?');
  readonly message = input('');

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}
