import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { NotificationService, NotificationType } from '@core/services/notification.service';

const STYLES: Record<NotificationType, string> = {
  success: 'border-success',
  error: 'border-danger',
  warning: 'border-warning',
  info: 'border-info'
};

/** Muestra las notificaciones de NotificationService. Se monta una sola vez en App. */
@Component({
  selector: 'app-toast-container',
  imports: [TranslatePipe],
  template: `
    <div
      class="pointer-events-none fixed right-4 bottom-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2"
      aria-live="polite"
    >
      @for (n of notifications.notifications(); track n.id) {
        <div
          role="status"
          class="pointer-events-auto flex items-start gap-3 rounded-xl border-l-4 bg-surface-0 p-4 text-sm text-surface-900 shadow-lg dark:bg-surface-800 dark:text-surface-100"
          [class]="styles[n.type]"
        >
          <p class="flex-1">{{ n.message | translate }}</p>
          <button
            type="button"
            class="text-surface-700 hover:text-surface-900 dark:text-surface-200"
            [attr.aria-label]="'common.close' | translate"
            (click)="notifications.dismiss(n.id)"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToastContainerComponent {
  protected readonly notifications = inject(NotificationService);
  protected readonly styles = STYLES;
}
