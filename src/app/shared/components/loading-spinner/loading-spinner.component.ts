import {ChangeDetectionStrategy, Component, Input, computed} from '@angular/core';
import {Observable, of} from 'rxjs';
import {toSignal} from '@angular/core/rxjs-interop';
import {MatProgressSpinner} from '@angular/material/progress-spinner';

export type SpinnerSize = 'small' | 'medium' | 'large';
export type SpinnerType = 'inline' | 'overlay';
export type SpinnerColor = 'primary' | 'accent' | 'warn';

@Component({
  selector: 'app-loading-spinner',
  templateUrl: './loading-spinner.component.html',
  styleUrls: ['./loading-spinner.component.scss'],
  standalone: true,
  imports: [
    MatProgressSpinner
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingSpinnerComponent {
  @Input() show: boolean | Observable<boolean> | null = false;
  @Input() size: SpinnerSize = 'medium';
  @Input() type: SpinnerType = 'inline';
  @Input() color: SpinnerColor = 'primary';
  @Input() text: string = 'Loading...';

  private isObservable(x: any): x is Observable<boolean> {
    return !!x && typeof x.subscribe === 'function';
  }

  showSignal = toSignal(
    this.isObservable(this.show) ? this.show : of(!!this.show),
    {initialValue: false}
  );

  diameter = computed(() => {
    switch (this.size) {
      case 'small':
        return 30;
      case 'large':
        return 70;
      default:
        return 50;
    }
  });

  containerClass = computed(() => {
    return {
      'loading-container': true,
      [`size-${this.size}`]: true,
      [`type-${this.type}`]: true
    };
  });
}
