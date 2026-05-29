import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api';
import { Product } from '../../../models/product.model';
import { Category } from '../../../models/category.model';
import { ChangeDetectorRef, inject } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {

  private cdr = inject(ChangeDetectorRef);

  products: Product[] = [];
  filtered: Product[] = [];
  categories: Category[] = [];
  loading = true;
  showModal = false;
  isEdit = false;
  saving = false;
  deleteConfirmId: number | null = null;
  searchKeyword = '';

  form = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    categoryId: 0,
    imageUrls: ['']
  };

  constructor(private api: ApiService) {}

  ngOnInit() {
    console.log('INIT START');
    this.loading = true;

    this.loadProducts();

    this.api.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: () => {}
    });

    console.log('INIT END');
  }

  loadProducts() {
    this.api.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filtered = [...data];

        this.loading = false;

        // 👇 ده أهم سطر لحل مشكلة UI update
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  search() {
    const kw = this.searchKeyword.toLowerCase().trim();
    this.filtered = kw
      ? this.products.filter(p =>
          p.name.toLowerCase().includes(kw) ||
          (p.description?.toLowerCase().includes(kw)))
      : this.products;
  }

  openAdd() {
    this.form = { id: 0, name: '', description: '', price: 0, categoryId: 0, imageUrls: [''] };
    this.isEdit = false;
    this.showModal = true;
  }

  openEdit(p: Product) {
    this.form = {
      id: p.id,
      name: p.name,
      description: p.description || '',
      price: p.price,
      categoryId: p.categoryId,
      imageUrls: p.images.length > 0 ? p.images.map(i => i.imageUrl) : ['']
    };
    this.isEdit = true;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  addImageUrl() {
    this.form.imageUrls.push('');
  }

  removeImageUrl(index: number) {
    if (this.form.imageUrls.length > 1)
      this.form.imageUrls.splice(index, 1);
  }

  save() {
    this.saving = true;

    const data = {
      name: this.form.name,
      description: this.form.description || null,
      price: this.form.price,
      categoryId: this.form.categoryId,
      imageUrls: this.form.imageUrls.filter(u => u.trim() !== '')
    };

    const req = this.isEdit
      ? this.api.updateProduct(this.form.id, data)
      : this.api.createProduct(data);

    req.subscribe({
      next: () => {
        this.saving = false;
        this.closeModal();
        this.loadProducts();
      },
      error: () => {
        this.saving = false;
      }
    });
  }

  confirmDelete(id: number) {
    this.deleteConfirmId = id;
  }

  cancelDelete() {
    this.deleteConfirmId = null;
  }

  delete() {
    if (!this.deleteConfirmId) return;

    this.api.deleteProduct(this.deleteConfirmId).subscribe({
      next: () => {
        this.deleteConfirmId = null;
        this.loadProducts();
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/admin/login';
  }
}