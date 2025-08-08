import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AutenticacionService } from '../service/autenticacion.service';

export const autenticaGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authServicio = inject(AutenticacionService);

  if (authServicio.sessionIniciada()) {
    return true;
  } else {
    window.alert('Debes iniciar sesión para acceder a esta página');
    localStorage.setItem('redirectUrl', state.url);
    return router.parseUrl('/login');
  }
};
