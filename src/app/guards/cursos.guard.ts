import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AutenticacionService } from '../service/autenticacion.service';

@Injectable({
  providedIn: 'root'
})
export class CursosGuard implements CanActivate {
  constructor(private authService: AutenticacionService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.sessionIniciada()) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
