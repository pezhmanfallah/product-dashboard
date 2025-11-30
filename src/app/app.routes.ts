import {Routes} from '@angular/router';
import {authGuard} from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'products',
    canActivate: [authGuard],
    loadComponent: () => import('./products/containers/products-pages/products-page.component').then(m => m.ProductsPageComponent)
  },
  {
    path: 'products/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./products/containers/product-detail-page/product-detail-page.component').then(m => m.ProductDetailPageComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login-page.component').then(m => m.LoginPageComponent)
  },
  {path: '', redirectTo: 'products', pathMatch: 'full'}
];
