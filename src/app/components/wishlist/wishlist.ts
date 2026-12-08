import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { WishlistService } from '../../core/services/wishlist/wishlist-service';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IWishlist } from '../../core/interfaces/iwishlist';
import { CartService } from '../../core/services/cart/cart-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist implements OnInit {
   private readonly wishlistService=inject(WishlistService)
   private readonly cartService=inject(CartService)
   private readonly toastrService=inject(ToastrService);

   private platformId = inject(PLATFORM_ID);

   wishlistItems=signal<IWishlist[]>([]);
 
   ngOnInit(): void {
     this.getWithListitems();
   }

   getWithListitems():void{
   if(isPlatformBrowser(this.platformId))
   {
     this.wishlistService.getLoggedUserWishlist().subscribe({
      next:(value)=> {
      this.wishlistItems.set(value.data);
      },
    })
   }
  }

addtoCart(id:string):void{
   this.cartService.addProductToCart(id).subscribe({
    next:(value)=> {
      this.cartService.cartnumber.set(value.numOfCartItems);
      console.log(this.cartService.cartnumber);
      this.toastrService.success(value.message.split(" ",3).join(" "),"",{ progressBar: true, closeButton: true})
    }
   })
  }


  removeItem(id: string): void {
  this.wishlistService.removeproductfromwishlist(id).subscribe({
    next: (res) => {
        this.wishlistItems.update(items =>
        items.filter(item => item._id !== id)
      );
     this.wishlistService.wishListNavNumber.set(res.data.length);
    }
  });
}



}
