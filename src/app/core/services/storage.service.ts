import { Injectable, inject } from '@angular/core';
import { APP_CONFIG } from '@core/config/app-config.token';

/**
 * Envoltorio tipado sobre localStorage con prefijo por app.
 * Tolera entornos sin storage (modo privado, SSR futuro).
 */
@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly prefix = `${inject(APP_CONFIG).appName.split(' ')[0].toLowerCase()}:`;

  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(this.prefix + key);
      return raw === null ? null : (JSON.parse(raw) as T);
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
    } catch {
      /* storage no disponible */
    }
  }

  remove(key: string): void {
    try {
      localStorage.removeItem(this.prefix + key);
    } catch {
      /* storage no disponible */
    }
  }
}
