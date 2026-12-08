import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sortProducts',
})
export class SortProductsPipe implements PipeTransform {
    transform(products: any[], sortBy: string): any[] {
    if (!products) return [];

    const sortedProducts = [...products];

    switch (sortBy) {
      case 'price-asc':
        return sortedProducts.sort((a, b) => a.price - b.price);

      case 'price-desc':
        return sortedProducts.sort((a, b) => b.price - a.price);

      case 'latest':
      default:
        return sortedProducts.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  }
}
