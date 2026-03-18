import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Collection {
  id: number;
  imageUrl: string;
  alt: string;
}

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collections.component.html',
  styleUrls: ['./collections.component.css']
})
export class CollectionsComponent {
  collections: Collection[] = [
    {
      id: 1,
      imageUrl: 'https://ez-jerseys.com/cdn/shop/files/FCB9697home.png?v=1765138346&width=1200',
      alt: 'Colección 1'
    },
    {
      id: 2,
      imageUrl: 'https://cdn.media.amplience.net/i/frasersdev/37415618_o?fmt=auto&upscale=false&w=767&h=767&sm=scaleFit&$h-ttl$',
      alt: 'Colección 2'
    },
    {
      id: 3,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR39bBOIYLqK4cSccvQx_mTO80hl_JP93MzLA&s',
      alt: 'Colección 3'
    }
  ];
}
