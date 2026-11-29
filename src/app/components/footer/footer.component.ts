import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  logoFallback(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.style.display = 'none';
  }
}
