import {NgModule} from '@angular/core';
import {SharedModule} from '../shared/shared.module';
import {ProductRepository} from './services/product.repository';
import {ProductService} from './services/product.service';
import {ProductStateService} from './services/product-state.service';

import {MatPaginatorModule} from '@angular/material/paginator';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {ProductItemComponent} from './components/product-item/product-item.component';
import {ProductListComponent} from './components/product-list/product-list.component';
import {ProductFilterComponent} from './components/product-filter/product-filter.component';
import {ProductsPageComponent} from './containers/products-pages/products-page.component';
import {ProductDetailPageComponent} from './containers/product-detail-page/product-detail-page.component';
import {ProductSalesChartComponent} from './charts/product-sales-chart/product-sales-chart.component';

@NgModule({
  declarations: [],
  imports: [
    SharedModule,
    MatPaginatorModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    ProductItemComponent,
    ProductListComponent,
    ProductFilterComponent,
    ProductsPageComponent,
    ProductDetailPageComponent,
    ProductSalesChartComponent
  ],
  providers: [
    ProductRepository,
    ProductService,
    ProductStateService
  ]
})
export class ProductsModule {
}
