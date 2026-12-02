import { Component, input, InputSignal } from '@angular/core';
import { IProduct } from '../../../core/interfaces/iproduct';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product: InputSignal<IProduct> = input.required();
}
