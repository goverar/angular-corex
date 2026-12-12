import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { LoggerService } from '@core/services/logger.service';
import { NotificationService } from '@core/services/notification.service';
import { catchError, throwError } from 'rxjs';
import { SKIP_ERROR_TOAST } from './http-context.tokens';

/** Mensaje (clave i18n) según el código HTTP. */
export function errorMessageKey(status: number): string {
  if (status === 0) return 'errors.network';
  if (status === 400 || status === 422) return 'errors.validation';
  if (status === 401) return 'errors.unauthorized';
  if (status === 403) return 'errors.forbidden';
  if (status === 404) return 'errors.notFound';
  if (status >= 500) return 'errors.server';
  return 'errors.unknown';
}

/**
 * Manejo centralizado de errores HTTP:
 * - 401: cierra sesión y redirige a login conservando la URL de retorno.
 * - Resto: muestra un toast (salvo SKIP_ERROR_TOAST) y re-lanza el error al llamador.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const notifications = inject(NotificationService);
  const logger = inject(LoggerService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        logger.error(`HTTP ${error.status} ${req.method} ${req.url}`, error.error);

        if (error.status === 401 && auth.isAuthenticated()) {
          auth.logout();
          void router.navigate(['/auth/login'], {
            queryParams: { returnUrl: router.url }
          });
        }

        if (!req.context.get(SKIP_ERROR_TOAST)) {
          notifications.error(errorMessageKey(error.status));
        }
      }
      return throwError(() => error);
    })
  );
};
