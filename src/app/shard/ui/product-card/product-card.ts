import { join } from 'node:path';
import { Component, inject, input, InputSignal } from '@angular/core';
import { IProduct } from '../../../core/interfaces/iproduct';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart-service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../core/services/wishlist/wishlist-service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product: InputSignal<IProduct> = input.required();
  
  private readonly cartService=inject(CartService);
  private readonly wishlistService=inject(WishlistService);
  private readonly toastrService=inject(ToastrService);

  addtoCart(id:string):void{
   this.cartService.addProductToCart(id).subscribe({
    next:(value)=> {
      this.cartService.cartnumber.set(value.numOfCartItems);
      console.log(this.cartService.cartnumber);
      this.toastrService.success(value.message.split(" ",3).join(" "),"",{ progressBar: true, closeButton: true})
    }
   })
  }

  addtoWishList(id:string):void{
   this.wishlistService.addproducttowishlist(id).subscribe({
    next:(value)=> {
      this.wishlistService.wishListNavNumber.set(value.data.length);
      this.toastrService.success(value.message.split(" ",3).join(" "),"",{ progressBar: true, closeButton: true})
    }
   })
  }
 
}
