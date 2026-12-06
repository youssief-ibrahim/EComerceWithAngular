import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../core/services/category/category-service';
import { ICategory } from '../../core/interfaces/icategory';
import { IBrand } from '../../core/interfaces/ibrand';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.html',
  styleUrl: './brands.css',
})
export class Brands implements OnInit {

    private readonly categoryService = inject(CategoryService);

  ngOnInit(): void {
    this.getAllBrandsData();
  }
  brandsList = signal<IBrand[]>([]);
  
    getAllBrandsData(): void {
    this.categoryService.getAllBrands().subscribe({
      next: (res) => {
        this.brandsList.set(res.data);
      }
    });
  }
}
