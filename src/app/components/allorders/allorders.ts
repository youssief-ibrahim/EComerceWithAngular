import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth-service';
import { OrderService } from '../../core/services/order/order-service';
import { IOrder } from '../../core/interfaces/iorder';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-allorders',
  imports: [NgClass, DatePipe, RouterLink],
  templateUrl: './allorders.html',
  styleUrl: './allorders.css',
})
export class Allorders implements OnInit {
 private readonly authService=inject(AuthService)
 private readonly orderService=inject(OrderService)

 getallOrders = signal<IOrder[]>([]);

ngOnInit(): void {
  this.authService.saveUserData();
  this.getOrders();
}

getOrders(): void {
  const userId = this.authService.userData()?.id;
 if(userId)
 {
  this.orderService.getUserOrder(userId).subscribe({
    next: (value) => {
      this.getallOrders.set(value);
    },
  });
}
}
}
