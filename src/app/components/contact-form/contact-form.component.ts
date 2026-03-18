import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent {
  nombre = '';
  apellidos = '';
  asunto = '';
  mensaje = '';

  enviar(): void {
    console.log({ nombre: this.nombre, apellidos: this.apellidos, asunto: this.asunto, mensaje: this.mensaje });
    // Aquí conectas con tu servicio de email o API
  }
}
