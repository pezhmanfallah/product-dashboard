import {Pipe, PipeTransform} from '@angular/core';

@Pipe({name: 'priceFormat'})
export class PriceFormatPipe implements PipeTransform {
  transform(value: number, currency = '€'): string {
    if (value == null) return '';
    return `${currency}${value.toFixed(2)}`;
  }
}
