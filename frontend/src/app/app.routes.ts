import { Routes } from '@angular/router';
import { adminGuard } from './core/admin.guard';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent) },
  {
    path: 'restaurantes/:id',
    loadComponent: () =>
      import('./pages/restaurant-detail/restaurant-detail.component').then(
        (m) => m.RestaurantDetailComponent
      ),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'cadastro',
    loadComponent: () =>
      import('./pages/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin/admin.component').then((m) => m.AdminComponent),
  },
  {
    path: 'avaliar/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/review/review.component').then((m) => m.ReviewComponent),
  },
  { path: '**', redirectTo: '' },
];
