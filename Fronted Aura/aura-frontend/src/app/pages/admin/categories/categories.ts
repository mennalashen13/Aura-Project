import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api';
import { Category } from '../../../models/category.model';
import { ChangeDetectorRef, inject } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class Categories implements OnInit {

  private cdr = inject(ChangeDetectorRef);

  categories: Category[] = [];
  loading = true;
  showModal = false;
  isEdit = false;
  saving = false;
  deleteConfirmId: number | null = null;

  form = { id: 0, name: '', imageUrl: '' };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.loading = true;

    this.api.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;

        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  openAdd() {
    this.form = { id: 0, name: '', imageUrl: '' };
    this.isEdit = false;
    this.showModal = true;
  }

  openEdit(cat: Category) {
    this.form = {
      id: cat.id,
      name: cat.name,
      imageUrl: cat.imageUrl || ''
    };
    this.isEdit = true;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  save() {
    this.saving = true;

    const data = {
      name: this.form.name,
      imageUrl: this.form.imageUrl || null
    };

    const req = this.isEdit
      ? this.api.updateCategory(this.form.id, data)
      : this.api.createCategory(data);

    req.subscribe({
      next: () => {
        this.saving = false;
        this.closeModal();
        this.loadCategories();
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

    this.api.deleteCategory(this.deleteConfirmId).subscribe({
      next: () => {
        this.deleteConfirmId = null;
        this.loadCategories();
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/admin/login';
  }
}