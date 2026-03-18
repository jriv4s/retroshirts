import { Component } from '@angular/core';
import { FeaturedProductsComponent } from '../featured-products/featured-products.component';
import { CollectionsComponent } from '../collections/collections.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [FeaturedProductsComponent,CollectionsComponent, FooterComponent], // ← añade esto
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {

}
