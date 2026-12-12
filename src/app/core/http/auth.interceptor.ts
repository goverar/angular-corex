import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '@core/auth/auth.service';
import { APP_CONFIG } from '@core/config/app-config.token';

/** Agrega `Authorization: Bearer <token>` solo a las peticiones dirigidas a nuestra API. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const apiUrl = inject(APP_CONFIG).apiUrl;

  if (!token || !req.url.startsWith(apiUrl)) return next(req);

  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
