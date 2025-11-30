import {Injectable} from '@angular/core';
import {ApiService} from '../../core/services/api.service';
import {ProductDto} from '../../shared/models/product.dto';

@Injectable({
  providedIn: 'root'
})
export class ProductRepository {
  constructor(private api: ApiService) {
  }

  fetchAll(limit = 100, skip = 0) {
    return this.api.get<{ products: ProductDto[]; total?: number }>(
      `/products`,
      {limit, skip}
    );
  }

  search(q: string, limit = 100, skip = 0) {
    return this.api.get<{ products: ProductDto[]; total?: number }>(
      `/products/search`,
      {q, limit, skip}
    );
  }

  fetchByCategory(category: string, limit = 100, skip = 0) {
    return this.api.get<{ products: ProductDto[]; total?: number }>(
      `/products/category/${encodeURIComponent(category)}`,
      {limit, skip}
    );
  }

  fetchById(id: number) {
    return this.api.get<ProductDto>(`/products/${id}`);
  }
}
