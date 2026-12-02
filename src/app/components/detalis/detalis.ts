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

@Component({
  selector: 'app-detalis',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './detalis.html',
  styleUrl: './detalis.css',
})
export class Detalis implements OnInit {

  private readonly activeroute = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);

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

  getspacificProduct(id: string): void {
    this.productService.getSpecificProducts(id).subscribe({
      next: (res) => {
        this.detalsproduct.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  slideTo(index: number): void {
    this.swiperMain.nativeElement.swiper.slideTo(index);
  }
}