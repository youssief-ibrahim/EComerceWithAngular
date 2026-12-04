import { Component, inject, OnInit } from '@angular/core';
import { Slider } from './components/slider/slider';
import { HomeCategory } from './components/home-category/home-category';
import { Product } from './components/product/product';

@Component({
  selector: 'app-home',
  imports: [Slider, HomeCategory, Product],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
