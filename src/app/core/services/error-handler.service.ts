import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class ErrorHandlerService {
  constructor(private snack: MatSnackBar) {}

  show(message: string) {
    this.snack.open(message, 'OK', { duration: 5000 });
  }

  handleError(err: any) {
    console.error(err);
    const message = err?.message || 'An unexpected error occurred';
    this.show(message);
  }
}
