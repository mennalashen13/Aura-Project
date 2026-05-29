import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { Category } from '../../models/category.model';
import { ChangeDetectorRef, inject } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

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
      error: (err) => {
        console.log(err);
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }
}