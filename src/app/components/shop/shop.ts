import { Component, inject, OnInit, signal } from '@angular/core';
import { IProduct } from '../../core/interfaces/iproduct';
import { ProductService } from '../../core/services/product/product-service';
import { ProductCard } from '../../shard/ui/product-card/product-card';
import { NgxPaginationModule } from 'ngx-pagination';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SortProductsPipe } from '../../core/pipes/sort-products-pipe';

@Component({
  selector: 'app-shop',
  imports: [ProductCard,RouterLink,NgxPaginationModule,SortProductsPipe],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop implements OnInit {
   private readonly productsService = inject(ProductService);
   private readonly activatedRoute = inject(ActivatedRoute);

    pageSize = signal<number>(0);
    currentPage = signal<number>(0);
    maxPageInPagination = signal<number>(0);
    total = signal<number>(0);

    productList = signal<IProduct[]>([]);
    categoryName = signal('');
    sortBy = signal<string>('latest');


    ngOnInit(): void {
      this.activatedRoute.queryParamMap.subscribe({
        next:(params)=> {
          if(params.get('category')){
            this.getProductsByCategoryData(params.get('category')!);
             this.categoryName.set(params.get('slug')!);
          }
          else if(params.get('brand')){
           this.getProductsBybrandData(params.get('brand')!);
           this.categoryName.set(params.get('slug')!);
          }
          else{
             this.getAllProductsData();
             this.categoryName.set('');
          }
        },
      })
    }

  getAllProductsData(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.productList.set(res.data);
        this.pageSize.set(res.metadata.limit);
        this.currentPage.set(res.metadata.currentPage);
        this.total.set(res.results);
        this.maxPageInPagination.set(res.metadata.numberOfPages)
       
      }
    });
  }

    getProductsByCategoryData(categoryId: string): void {
    this.productsService.getProductsByCategory(categoryId).subscribe({
      next: (res) => {
        this.productList.set(res.data);
      }
    });
  }
    getProductsBybrandData(brandId: string): void {
    this.productsService.getProductsBybrand(brandId).subscribe({
      next: (res) => {
        this.productList.set(res.data);
      }
    });
  }
    pageChanged(e: number): void {
    this.productsService.getAllProducts(e).subscribe({
      next: (res) => {
        this.productList.set(res.data);
        this.pageSize.set(res.metadata.limit);
        this.currentPage.set(res.metadata.currentPage);
        this.total.set(res.results);
        this.maxPageInPagination.set(res.metadata.numberOfPages)
        console.log(res);
      }
    });
  }

  onSortChange(event: Event): void {
  const value = (event.target as HTMLSelectElement).value;
  this.sortBy.set(value);
}

}
