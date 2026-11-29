import { Component, HostBinding, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  menuExpanded = true;
  mobileView = false;

  @HostBinding('class.menu-expanded') get expandedClass(): boolean {
    return this.menuExpanded;
  }
  @HostBinding('class.mobile-view') get mobileClass(): boolean {
    return this.mobileView;
  }

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.updateViewport();
  }

  @HostListener('window:resize') onResize(): void {
    this.updateViewport();
  }

  private updateViewport(): void {
    const mobile = window.innerWidth <= 860;
    if (mobile !== this.mobileView) {
      this.mobileView = mobile;
      this.menuExpanded = !mobile;
    }
  }

  toggleMenu(): void {
    this.menuExpanded = !this.menuExpanded;
  }

  cerrarMenu(): void {
    if (this.mobileView) this.menuExpanded = false;
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.menuExpanded = this.mobileView ? false : true;
    this.router.navigate(['/login']);
  }


  logoFallback(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.onerror = null;
    image.style.display = 'none';
  }
}
