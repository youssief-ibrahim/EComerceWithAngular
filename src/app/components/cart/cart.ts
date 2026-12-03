import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { CartService } from '../../core/services/cart/cart-service';
import { isPlatformBrowser } from '@angular/common';
import { ICart } from '../../core/interfaces/icart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
 private readonly cartService=inject(CartService)
 private platformId = inject(PLATFORM_ID);


 cartDetals=signal<ICart>({} as ICart);

  ngOnInit(): void {
   this.getcartitems();
  }

  getcartitems():void{
   if(isPlatformBrowser(this.platformId))
   {
     this.cartService.getProductOfCartt().subscribe({
      next:(value)=> {
        console.log(value.data);
        this.cartDetals.set(value.data);
      },
    })
   }
  }
  removeItem(id:string):void{
   this.cartService.removeSpacfecProduct(id).subscribe({
    next:(value)=> {
      console.log(value)
      this.cartDetals.set(value.data);
    },
    error:(err)=> {
      console.log(err)
    },
   })
  }

  updateCount(id:string,countnumber:number){
    this.cartService.updateProductQuintity(id,countnumber).subscribe({
    next:(value)=> {
      console.log(value)
      this.cartDetals.set(value.data);
    },
    error:(err)=> {
      console.log(err)
    },
   })
  }

  clearAllCart():void{
    this.cartService.clearCartItem().subscribe({
    next:(value)=> {
      console.log(value)
      if(value.message=="success")
      {
        this.cartDetals.set({ products: [], totalCartPrice: 0 } as any);
      }
    },
    error:(err)=> {
      console.log(err)
    },
   })
  }
}
