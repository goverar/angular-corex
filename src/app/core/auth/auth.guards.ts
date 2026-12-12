import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/** Permite el acceso solo con sesión activa; si no, redirige a login con returnUrl. */
export const authGuard: CanMatchFn = (_route, segments) => {
  if (inject(AuthService).isAuthenticated()) return true;

  const returnUrl = '/' + segments.map(s => s.path).join('/');
  return inject(Router).createUrlTree(['/auth/login'], { queryParams: { returnUrl } });
};

/** Para pantallas de invitado (login, registro): si ya hay sesión, va al dashboard. */
export const guestGuard: CanMatchFn = () =>
  inject(AuthService).isAuthenticated() ? inject(Router).createUrlTree(['/dashboard']) : true;

/**
 * Restringe por rol. Uso en rutas:
 * `{ path: 'admin', canMatch: [authGuard, roleGuard('admin')], loadComponent: ... }`
 */
export const roleGuard =
  (...roles: string[]): CanMatchFn =>
  () =>
    inject(AuthService).hasRole(...roles) ? true : inject(Router).createUrlTree(['/']);
