import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  inject,
  OnInit,
  signal,
  ElementRef,
  ViewChild
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product/product-service';
import { IProduct } from '../../core/interfaces/iproduct';
import { CartService } from '../../core/services/cart/cart-service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../core/services/wishlist/wishlist-service';

@Component({
  selector: 'app-detalis',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './detalis.html',
  styleUrl: './detalis.css',
})
export class Detalis implements OnInit {

  private readonly activeroute = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService=inject(CartService);
  private readonly wishlistService=inject(WishlistService);
  private readonly toastrService=inject(ToastrService);

  @ViewChild('swiperMain') swiperMain!: ElementRef;

  swiperConfig = {
    spaceBetween: 10,
    navigation: false,
    pagination: { clickable: true },
    breakpoints: {
      0: { slidesPerView: 1 },
    },
  };

  detalsproduct = signal<IProduct>({} as IProduct);

  ngOnInit(): void {
    this.activeroute.paramMap.subscribe({
      next: (res) => {
        let productid = res.get('id');
        this.getspacificProduct(productid!);
      }
    });
  }

  addtoCart(id:string):void{
     this.cartService.addProductToCart(id).subscribe({
    next:(value)=> {
      this.cartService.cartnumber.set(value.numOfCartItems);
      this.toastrService.success(value.message.split(" ",3).join(" "),"",{ progressBar: true, closeButton: true})
    },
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

  getspacificProduct(id: string): void {
    this.productService.getSpecificProducts(id).subscribe({
      next: (res) => {
        this.detalsproduct.set(res.data);
      }
    });
  }

  slideTo(index: number): void {
    this.swiperMain.nativeElement.swiper.slideTo(index);
  }
}