import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductCardComponent, Product } from '../product-card/product-card.component';

@Component({
  selector: 'app-featured-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './featured-products.component.html',
  styleUrls: ['./featured-products.component.css']
})
export class FeaturedProductsComponent {
@Input() title: string = 'Productos Destacados';
products: Product[] = [
    {
      id: 1,
      name: 'Manchester Utd. 2008 – 2009',
      price: 30,
      imageUrl: 'https://classicfootballkit.es/cdn/shop/files/resize-0-main01692630253_1000x.jpg?v=1700241620'
    },
    {
      id: 2,
      name: 'Sevilla FC 1991 – 1992',
      price: 30,
      imageUrl: 'https://sinergiastore.cl/wp-content/uploads/2024/09/Photoroom_031_20240926_232430.png.webp'
    },
    {
      id: 3,
      name: 'Argentina 1986 – Titular',
      price: 35,
      imageUrl: 'https://camisetasfutbolbaloncesto.com/cdn/shop/files/WhatsAppImage2024-10-03at14.23.45-Photoroom.jpg?v=1728036931&width=1946'
    },
    {
      id: 4,
      name: 'A.C. Milan 1988 – 1989',
      price: 32,
      imageUrl: 'https://www.retrofootball.es/media/catalog/product/cache/9/image/1300x1300/9df78eab33525d08d6e5fb8d27136e95/m/i/milan88hpyss-milan-1988-89-retrofootball.jpg'
    },
    {
      id: 5,
      name: 'Real Madrid 2001 – 2002',
      price: 30,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCyKCOFBZwWfYqukj6C3PTYFz1c4dZ-eF0qQ&s'
    }
  ];
}
