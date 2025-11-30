import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {switchMap, map} from 'rxjs/operators';
import {Observable} from 'rxjs';
import {ProductService} from '../../services/product.service';
import {MatToolbar} from '@angular/material/toolbar';
import {MatButton, MatIconButton} from '@angular/material/button';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
  MatCardActions
} from '@angular/material/card';
import {MatIcon} from '@angular/material/icon';
import {AsyncPipe} from '@angular/common';
import {Product} from '../../../shared/models/product.model';
import {ProductSalesChartComponent} from '../../charts/product-sales-chart/product-sales-chart.component';
import {MatChip} from '@angular/material/chips';
import {MatProgressSpinner} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-product-detail-page',
  templateUrl: './product-detail-page.component.html',
  styleUrls: ['./product-detail-page.component.scss'],
  imports: [
    MatToolbar,
    MatIcon,
    MatIconButton,
    RouterLink,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    AsyncPipe,
    ProductSalesChartComponent,
    MatChip,
    MatProgressSpinner,
    MatButton
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailPageComponent {
  product$: Observable<Product>;
  private route = inject(ActivatedRoute)

  constructor(private productService: ProductService) {
    this.product$ = this.route.paramMap.pipe(
      map(pm => Number(pm.get('id'))),
      switchMap(id => this.productService.getById$(id))
    );
  }

  handleImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.style.display = 'none';
  }

  sales$ = this.route.paramMap.pipe(
    map(pm => +pm.get('id')!),
    map(id => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

      return months.map((month, index) => ({
        month: month,
        sales: ((id * (index + 1)) % 20) + 2
      }));
    })
  );
}
