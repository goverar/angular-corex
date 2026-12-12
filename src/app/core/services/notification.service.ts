import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface AppNotification {
  id: number;
  type: NotificationType;
  /** Texto o clave de traducción. */
  message: string;
}

/** Cola de notificaciones (toasts) basada en signals. La muestra ToastContainerComponent. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private nextId = 0;
  private readonly _notifications = signal<AppNotification[]>([]);
  readonly notifications = this._notifications.asReadonly();

  success(message: string, durationMs = 4000): void {
    this.show('success', message, durationMs);
  }

  error(message: string, durationMs = 6000): void {
    this.show('error', message, durationMs);
  }

  warning(message: string, durationMs = 5000): void {
    this.show('warning', message, durationMs);
  }

  info(message: string, durationMs = 4000): void {
    this.show('info', message, durationMs);
  }

  dismiss(id: number): void {
    this._notifications.update(list => list.filter(n => n.id !== id));
  }

  private show(type: NotificationType, message: string, durationMs: number): void {
    const id = ++this.nextId;
    this._notifications.update(list => [...list, { id, type, message }]);
    if (durationMs > 0) setTimeout(() => this.dismiss(id), durationMs);
  }
}
