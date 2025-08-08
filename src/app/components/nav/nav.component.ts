import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AutenticacionService } from '../../service/autenticacion.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']  // <-- corregido
})
export class NavComponent {
  constructor(public authServicio: AutenticacionService, private router: Router) {}

  sesionIniciada(): boolean {
    return this.authServicio.estaAutenticado();
  }

  logout(): void {
    this.authServicio.logout();
    this.router.navigateByUrl('/login');
  }
}
