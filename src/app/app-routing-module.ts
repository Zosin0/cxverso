import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Admin } from './pages/admin/admin'
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { ManageProducts } from './pages/admin/manage-products/manage-products';


const routes: Routes = [
  {path: 'home', component: Home },
  {path: 'products', component: Products },
  {path:'products/:id', component: ProductDetail },

  {path:'admin',
    component: Admin,
    children:[
        {path:'dashboard', component: Dashboard },
        {path:'manage-products', component: ManageProducts },
    ]
  },

  {path: '', redirectTo: '/home', pathMatch: 'full' },

  {path: '**', component: NotFound},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
