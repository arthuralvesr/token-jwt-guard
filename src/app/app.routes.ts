import { Routes } from '@angular/router';
import { Login } from './auths/login/login';
import { AdminLayout } from './components/admin-layout/admin-layout';
import { authGuard } from './guards/auth-guard';
import { CategoryForm } from './pages/categories/category-form/category-form';
import { CategoryList } from './pages/categories/category-list/category-list';
import { ProductForm } from './pages/products/product-form/product-form';
import { ProductList } from './pages/products/product-list/product-list';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    component: AdminLayout,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'products' },
      {
        path: 'products',
        component: ProductList
      },
      {
        path: 'products/new',
        component: ProductForm
      },
      {
        path: 'products/:id/edit',
        component: ProductForm
      },
      {
        path: 'categories',
        component: CategoryList
      },
      {
        path: 'categories/new',
        component: CategoryForm
      },
      {
        path: 'categories/:id/edit',
        component: CategoryForm
      }
    ]
  },
  { path: '**', redirectTo: 'products' }
];
