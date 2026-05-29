import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CategoryProducts } from './pages/category-products/category-products';
import { Login } from './pages/admin/login/login';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { Categories } from './pages/admin/categories/categories';
import { Products } from './pages/admin/products/products';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'category/:id', component: CategoryProducts },
  { path: 'admin/login', component: Login },
  {
    path: 'admin',
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'categories', component: Categories },
      { path: 'products', component: Products },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];