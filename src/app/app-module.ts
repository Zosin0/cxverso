import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { ProductDetail } from './pages/product-detail/product-detail';
import { NotFound } from './pages/not-found/not-found';
import { Admin } from './pages/admin/admin';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { ManageProducts } from './pages/admin/manage-products/manage-products';

@NgModule({
  declarations: [
    App,
    Home,
    Products,
    ProductDetail,
    NotFound,
    Admin,
    Dashboard,
    ManageProducts
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
