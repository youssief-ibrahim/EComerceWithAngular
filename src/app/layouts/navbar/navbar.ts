import { Component, computed, inject, OnInit, PLATFORM_ID, Signal } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth-service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart/cart-service';
import { isPlatformBrowser } from '@angular/common';
import { WishlistService } from '../../core/services/wishlist/wishlist-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
   private readonly authService = inject(AuthService);
   private readonly cartService = inject(CartService);
   private readonly wishlistService = inject(WishlistService);
   private readonly pLATFORM_ID = inject(PLATFORM_ID);
  logged:Signal<boolean> = computed(() => this.authService.isLogged());

  isMenuOpen = false;

  navCartcount:Signal<number>=computed(()=>this.cartService.cartnumber());  //معتمد علي Signal 
  navwithlistcount:Signal<number>=computed(()=>this.wishlistService.wishListNavNumber());  //معتمد علي Signal 
 
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    
     if(isPlatformBrowser(this.pLATFORM_ID))
   {
    const token=localStorage.getItem("userToken");
    if(token)
    {
      this.getcarcount();
      this.getwithlistcount();
      this.authService.isLogged.set(true);
    }
   }
  
}

  getcarcount():void{
   this.cartService.getProductOfCartt().subscribe({
      next:(value)=> {
       this.cartService.cartnumber.set(value.numOfCartItems);
      },
    })
  }

   getwithlistcount():void{
   this.wishlistService.getLoggedUserWishlist().subscribe({
      next:(value)=> {
       this.wishlistService.wishListNavNumber.set(value.count);
      },
    })
  }

  logOut(): void {
    this.authService.logOut();
  }
}
