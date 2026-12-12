import { InjectionToken } from '@angular/core';
import { environment } from '@env/environment';
import { AppEnvironment } from '@env/environment.model';

/**
 * Configuración de la app inyectable. Usar `inject(APP_CONFIG)` en vez de importar
 * `environment` directamente: facilita los tests y la configuración por cliente.
 */
export const APP_CONFIG = new InjectionToken<AppEnvironment>('APP_CONFIG', {
  providedIn: 'root',
  factory: () => environment
});
