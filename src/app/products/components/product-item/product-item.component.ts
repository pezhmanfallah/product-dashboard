import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {RouterLink} from '@angular/router';
import {TruncatePipe} from '../../../shared/pipes/truncate.pipe';
import {Product} from '../../../shared/models/product.model';
import {MatIcon} from '@angular/material/icon';
import {MatChip} from '@angular/material/chips';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss'],
  standalone: true,
  imports: [
    MatCardHeader,
    MatCard,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatCardImage,
    MatButton,
    RouterLink,
    TruncatePipe,
    MatIcon,
    MatChip
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductItemComponent {
  @Input() product!: Product;
}
