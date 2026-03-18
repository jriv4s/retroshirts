import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Importa esto
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent], // Añade RouterOutlet aquí
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent { }
