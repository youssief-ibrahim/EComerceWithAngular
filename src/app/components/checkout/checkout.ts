import { Component, inject, OnInit, signal } from '@angular/core';
import { OrderService } from '../../core/services/order/order-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart/cart-service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  private readonly orderService=inject(OrderService);
  private readonly cartService=inject(CartService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);

  changePayment(el: HTMLInputElement): void {
    this.cashOrVisa.set(el.value);
  }

  cartId = signal<string>('');
  cashOrVisa = signal<string>('cash');
    checkOutForm = this.formBuilder.group({
      details: ['', Validators.required],
      phone: ['', Validators.required],
      city: ['', Validators.required],
  });


ngOnInit(): void {
  this.getCartId();
}

 getCartId(): void {
    this.activatedRoute.paramMap.subscribe((param) => {
      // console.log(param.get('id'));
      this.cartId.set(param.get('id')!);
    });
  }

    submitForm(): void {
    if (this.checkOutForm.valid) {

      if (this.cashOrVisa() == 'visa') {
        this.orderService.createvisaorder(this.cartId(), this.checkOutForm.value)
          .subscribe((res) => {
            console.log(res);
            if (res.status == 'success') {
              window.open(res.session.url, '_self');  //url stripe
            }
          });
      } else {
        this.orderService.createcashorder(this.cartId(), this.checkOutForm.value)
          .subscribe((res) => {
          
            if (res.status == 'success') {
             this.cartService.cartnumber.set(0);
              this.router.navigate(['/allorders']);
            }
          });
      }
    }
  }
  
}
