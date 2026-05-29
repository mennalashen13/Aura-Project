import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';
import { ChangeDetectorRef, inject } from '@angular/core';

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category-products.html',
  styleUrl: './category-products.scss'
})
export class CategoryProducts implements OnInit {

  private cdr = inject(ChangeDetectorRef);

  products: Product[] = [];
  category: Category | null = null;
  loading = true;

  constructor(
    private api: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.loading = true;

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getCategoryById(id).subscribe({
      next: (cat) => {
        this.category = cat;
        this.cdr.detectChanges();
      },
      error: () => {}
    });

    

    this.api.getProductsByCategory(id).subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
    
  }

  
}

