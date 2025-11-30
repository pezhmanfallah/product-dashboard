import {Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {Product} from '../../shared/models/product.model';

@Injectable()
export class ProductStateService {
  private productsSubject = new BehaviorSubject<Product[] | null>(null);
  products$ = this.productsSubject.asObservable();

  set(products: Product[] | null) {
    this.productsSubject.next(products);
  }

  getSnapshot() {
    return this.productsSubject.getValue();
  }
}
