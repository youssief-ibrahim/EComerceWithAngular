import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../../../core/services/product/product-service';
import { IProduct } from '../../../../core/interfaces/iproduct';
import { ProductCard } from '../../../../shard/ui/product-card/product-card';
import { SearchTextPipe } from '../../../../core/pipes/search-text-pipe';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../../core/services/cart/cart-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [ProductCard, SearchTextPipe, FormsModule, RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{
   private readonly productsService = inject(ProductService);
   private readonly cartService = inject(CartService);
    productList = signal<IProduct[]>([]);
    // textSearch:string="";
    textSearch=signal<string>("");
    ngOnInit(): void {
      this.getAllProductsData();
    }

    getAllProductsData(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.productList.set(res.data);
        // console.log(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
