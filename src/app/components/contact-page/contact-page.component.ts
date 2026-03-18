import { Component } from '@angular/core';
import { ContactFormComponent } from '../contact-form/contact-form.component';
import { FooterComponent } from '../footer/footer.component';
import { ContactInfoComponent } from "../contact-info/contact-info.component";

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ContactFormComponent, FooterComponent, ContactInfoComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.css'
})
export class ContactPageComponent {}
