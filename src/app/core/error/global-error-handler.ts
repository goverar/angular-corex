import { ErrorHandler, Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { LoggerService } from '@core/services/logger.service';
import { NotificationService } from '@core/services/notification.service';

/**
 * Captura errores no controlados de la app. Los errores HTTP ya los trata errorInterceptor.
 * Punto único para conectar un servicio de monitoreo (Sentry, etc.).
 */
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly logger = inject(LoggerService);
  private readonly notifications = inject(NotificationService);

  handleError(error: unknown): void {
    if (error instanceof HttpErrorResponse) return;
    this.logger.error('Error no controlado', error);
    this.notifications.error('errors.unexpected');
  }
}
