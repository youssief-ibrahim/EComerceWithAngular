import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../../../core/services/category/category-service';
import { ICategory } from '../../../../core/interfaces/icategory';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home-category',
  imports: [RouterLink],
  templateUrl: './home-category.html',
  styleUrl: './home-category.css',
})
export class HomeCategory implements OnInit {
  private readonly categoryService = inject(CategoryService);

  ngOnInit(): void {
    this.getAllCategoriesData();
  }
  categoriesList = signal<ICategory[]>([]);
    getAllCategoriesData(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categoriesList.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
