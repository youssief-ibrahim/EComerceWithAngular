import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Home } from './components/home/home';
import { Brands } from './components/brands/brands';
import { Categories } from './components/categories/categories';
import { Detalis } from './components/detalis/detalis';
import { Allorders } from './components/allorders/allorders';
import { Orders } from './components/orders/orders';
import { Forgetpassword } from './components/forgetpassword/forgetpassword';
import { Notfound } from './components/notfound/notfound';
import { Wishlist } from './components/wishlist/wishlist';
import { Checkout } from './components/checkout/checkout';
import { authGuard } from './core/guards/auth-guard';
import { areadyLoginGuard } from './core/guards/aready-login-guard';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home,title:"home" },
  { path: 'shop',loadComponent: () =>import('./components/shop/shop').then(c => c.Shop),title: 'Shop'},
  { path: 'cart', loadComponent: () =>import('./components/cart/cart').then(c =>c.Cart),title:"cart" },
  { path: 'brands', component: Brands,title:"brands" },
  { path: 'categories', component: Categories,title:"categories" },
  { path: 'withlist', component: Wishlist,title:"withlist" },
  { path: 'detalis/:id/:slug', component: Detalis,title:"detalis" },
  { path: 'allorders', component:Allorders,title:"allOrders" },
  { path: 'orders/:id', component:Orders,title:"orders" },
  { path: 'ckeckout', component:Checkout,title:"ckeckout", canActivate:[authGuard] },
  { path: 'login', component: Login,title:'login' ,canActivate:[areadyLoginGuard]},
  { path: 'register', component: Register,title:'register',canActivate:[areadyLoginGuard] },
  { path: 'forgetPassword', component: Forgetpassword,title:"forgetPassword",canActivate:[areadyLoginGuard] },
  { path: '**', component: Notfound , title:"Notfound"}
];