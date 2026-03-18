import { Routes } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturedProductsComponent } from './components/featured-products/featured-products.component';
import { ContactPageComponent } from './components/contact-page/contact-page.component';
export const routes: Routes = [
  { path: '', component: HeroComponent },         // Inicio con hero + productos
  { path: 'tienda', component: FeaturedProductsComponent }, // Tienda completa
  { path: 'contacto', component: ContactPageComponent },
];
