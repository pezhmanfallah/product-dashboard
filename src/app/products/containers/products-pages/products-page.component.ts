import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  OnInit
} from '@angular/core';
import {MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import {ProductService} from '../../services/product.service';
import {MatToolbar} from '@angular/material/toolbar';
import {ProductFilterComponent} from '../../components/product-filter/product-filter.component';
import {LoadingSpinnerComponent} from '../../../shared/components/loading-spinner/loading-spinner.component';
import {ProductListComponent} from '../../components/product-list/product-list.component';
import {AsyncPipe} from '@angular/common';
import {MatIcon} from '@angular/material/icon';
import {MatProgressSpinner} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-products-page',
  standalone: true,
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatToolbar,
    ProductFilterComponent,
    LoadingSpinnerComponent,
    ProductListComponent,
    MatPaginatorModule,
    AsyncPipe,
    MatIcon,
    MatProgressSpinner
  ]
})
export class ProductsPageComponent implements OnInit {

  private productService = inject(ProductService);

  // pagination signals
  pageSize = signal(12);
  pageIndex = signal(0);
  paginatorKey = signal(0);  // باعث Re-render کامل paginator می‌شود

  // filters
  currentFilters = signal({q: '', category: ''});
  categories = signal<string[]>([]);

  // streams
  products$ = this.productService.products$;
  loading$ = this.productService.loading$;
  total$ = this.productService.total$;

  constructor() {
  }

  ngOnInit(): void {
    // initial load
    this.productService.loadProducts({
      limit: this.pageSize(),
      skip: 0
    });

    // Fill categories when products load
    this.products$.subscribe(products => {
      if (products?.length) {
        this.categories.set([...new Set(products.map(p => p.category))]);
      }
    });
  }

  /** Filter handler */
  onFiltersChange(filters: { q: string; category: string }) {
    this.currentFilters.set(filters);

    const isClear = !filters.q && !filters.category;

    if (isClear) {
      this.pageSize.set(12);
      this.pageIndex.set(0);

      // Force rebuild paginator
      this.paginatorKey.update(v => v + 1);
    }

    this.productService.loadProducts({
      q: filters.q,
      category: filters.category,
      limit: this.pageSize(),
      skip: 0
    });
  }

  /** Pagination handler */
  onPage(event: PageEvent) {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);

    const skip = event.pageIndex * event.pageSize;

    this.productService.loadProducts({
      q: this.currentFilters().q,
      category: this.currentFilters().category,
      limit: event.pageSize,
      skip
    });
  }
}
