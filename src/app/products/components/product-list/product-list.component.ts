import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {ProductItemComponent} from '../product-item/product-item.component';
import {Product} from '../../../shared/models/product.model';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
  standalone: true,
  imports: [
    ProductItemComponent,
    MatIcon
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent {
  @Input() products: Product[] | null = [];

  trackById = (_: number, item: Product) => item.id;
}
