
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { retry, timeout } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Category } from '../models/category.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private url = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  private get<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.url}${endpoint}`).pipe(
      timeout(15000),
      retry(2)
    );
  }

  private authGet<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.url}${endpoint}`, { headers: this.authHeaders() }).pipe(
      timeout(15000),
      retry(2)
    );
  }

  // Public
  getCategories(): Observable<Category[]> {
    return this.get<Category[]>('/categories');
  }

  getCategoryById(id: number): Observable<Category> {
    return this.get<Category>(`/categories/${id}`);
  }

  getProductsByCategory(categoryId: number): Observable<Product[]> {
    return this.get<Product[]>(`/products/category/${categoryId}`);
  }

  searchProducts(keyword: string): Observable<Product[]> {
    return this.get<Product[]>(`/products/search?keyword=${keyword}`);
  }

  // Auth
  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.url}/auth/login`, { email, password }).pipe(
      timeout(15000),
      retry(1)
    );
  }

  // Admin - Categories
  createCategory(data: any): Observable<Category> {
    return this.http.post<Category>(`${this.url}/categories`, data, { headers: this.authHeaders() });
  }

  updateCategory(id: number, data: any): Observable<Category> {
    return this.http.put<Category>(`${this.url}/categories/${id}`, data, { headers: this.authHeaders() });
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/categories/${id}`, { headers: this.authHeaders() });
  }

  // Admin - Products
  getAllProducts(): Observable<Product[]> {
    return this.authGet<Product[]>('/products');
  }

  createProduct(data: any): Observable<Product> {
    return this.http.post<Product>(`${this.url}/products`, data, { headers: this.authHeaders() });
  }

  updateProduct(id: number, data: any): Observable<Product> {
    return this.http.put<Product>(`${this.url}/products/${id}`, data, { headers: this.authHeaders() });
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/products/${id}`, { headers: this.authHeaders() });
  }
}