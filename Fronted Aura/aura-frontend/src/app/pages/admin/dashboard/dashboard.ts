import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api';
import { Category } from '../../../models/category.model';
import { ChangeDetectorRef, inject } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private cdr = inject(ChangeDetectorRef);

  categories: Category[] = [];
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit() {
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

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/admin/login';
  }
}