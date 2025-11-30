import {ProductDto} from './product.dto';

export class Product {
  constructor(
    public id: number,
    public title: string,
    public description: string,
    public price: number,
    public category: string,
    public images: string[] = [],
    public brand?: string,
    public rating?: number,
    public stock?: number,
    public thumbnail?: string,
    public discountPercentage?: number
  ) {
  }

  get formattedPrice(): string {
    return `€${this.price.toFixed(2)}`;
  }

  static fromDto(dto: ProductDto): Product {
    return new Product(
      dto.id,
      dto.title,
      dto.description,
      dto.price,
      dto.category,
      dto.images ?? [],
      dto.brand,
      dto.rating,
      dto.stock,
      dto.thumbnail,
      dto.discountPercentage
    );
  }
}
