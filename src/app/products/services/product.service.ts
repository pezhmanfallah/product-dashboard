import { Injectable } from '@angular/core';
import { ProductRepository } from './product.repository';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Product } from '../../shared/models/product.model';
import { catchError, map, tap, finalize } from 'rxjs/operators';
import { ProductDto } from '../../shared/models/product.dto';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  private totalSubject = new BehaviorSubject<number>(0);
  total$ = this.totalSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  constructor(private repo: ProductRepository) {}

  loadProducts(options?: { q?: string; category?: string; limit?: number; skip?: number }) {
    this.loadingSubject.next(true);

    const limit = options?.limit ?? 30;
    const skip = options?.skip ?? 0;

    let obs$: Observable<{ products: ProductDto[]; total?: number }>;

    if (options?.q) {
      obs$ = this.repo.search(options.q, limit, skip);
    } else if (options?.category) {
      obs$ = this.repo.fetchByCategory(options.category, limit, skip);
    } else {
      obs$ = this.repo.fetchAll(limit, skip);
    }

    obs$
      .pipe(
        tap(res => this.totalSubject.next(res.total ?? 0)),
        map(res => res.products || []),
        map(dtos => dtos.map(dto => Product.fromDto(dto))),
        tap(products => this.productsSubject.next(products)),
        catchError(err => {
          console.error('ProductService.loadProducts error', err);
          this.productsSubject.next([]);
          this.totalSubject.next(0);
          return of([]);
        }),
        finalize(() => this.loadingSubject.next(false))
      )
      .subscribe();
  }

  getById$(id: number) {
    return this.repo.fetchById(id).pipe(map(dto => Product.fromDto(dto)));
  }
}
