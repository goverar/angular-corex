import { Injectable, inject } from '@angular/core';
import { APP_CONFIG } from '@core/config/app-config.token';

/** Logger centralizado. En producción solo emite warn/error. */
@Injectable({ providedIn: 'root' })
export class LoggerService {
  private readonly debugEnabled = inject(APP_CONFIG).enableDebugLogs;

  debug(message: string, ...data: unknown[]): void {
    if (this.debugEnabled) console.debug(`[debug] ${message}`, ...data);
  }

  info(message: string, ...data: unknown[]): void {
    if (this.debugEnabled) console.info(`[info] ${message}`, ...data);
  }

  warn(message: string, ...data: unknown[]): void {
    console.warn(`[warn] ${message}`, ...data);
  }

  error(message: string, ...data: unknown[]): void {
    console.error(`[error] ${message}`, ...data);
  }
}
