
import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Shop } from './components/shop/shop';
import { authGuard } from './core/guards/auth-guard';
import { areadyLoginGuard } from './core/guards/aready-login-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Eager Loading
  { path: 'home', component: Home, title: 'home' },
  { path: 'shop', component: Shop, title: 'Shop' },

  // Lazy Loading
  {
    path: 'cart',loadComponent: () =>import('./components/cart/cart').then(c => c.Cart),
    title: 'cart'
  },
  {
    path: 'brands',loadComponent: () =>import('./components/brands/brands').then(c => c.Brands),
    title: 'brands'
  },
  {
    path: 'categories',loadComponent: () =>import('./components/categories/categories').then(c => c.Categories),
    title: 'categories'
  },
  {
    path: 'withlist',loadComponent: () =>import('./components/wishlist/wishlist').then(c => c.Wishlist),
    title: 'withlist'
  },
  {
    path: 'detalis/:id/:slug',loadComponent: () =>import('./components/detalis/detalis').then(c => c.Detalis),
    title: 'detalis'
  },
  {
    path: 'allorders',loadComponent: () =>import('./components/allorders/allorders').then(c => c.Allorders),
    title: 'allOrders'
  },
  {
    path: 'ckeckout/:id',loadComponent: () =>import('./components/checkout/checkout').then(c => c.Checkout),
    title: 'ckeckout',
    canActivate: [authGuard]
  },
  {
    path: 'login',loadComponent: () =>import('./components/login/login').then(c => c.Login),
    title: 'login',
    canActivate: [areadyLoginGuard]
  },
  {
    path: 'register',loadComponent: () =>import('./components/register/register').then(c => c.Register),
    title: 'register',
    canActivate: [areadyLoginGuard]
  },
  {
    path: 'forgetPassword',loadComponent: () =>import('./components/forgetpassword/forgetpassword').then(c => c.Forgetpassword),
    title: 'forgetPassword',
    canActivate: [areadyLoginGuard]
  },
  {
    path: '**',loadComponent: () =>import('./components/notfound/notfound').then(c => c.Notfound),
    title: 'Notfound'
  }
];
