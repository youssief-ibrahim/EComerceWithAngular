import { Component, inject, input, InputSignal } from '@angular/core';
import { IProduct } from '../../../core/interfaces/iproduct';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart-service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product: InputSignal<IProduct> = input.required();
  
  private readonly cartService=inject(CartService);

  addtoCart(id:string):void{
   this.cartService.addProductToCart(id).subscribe({
    next:(value)=> {
      console.log(value.data);
    },
   })
  }
}
