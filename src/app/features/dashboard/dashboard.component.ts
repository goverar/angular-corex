import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AuthService } from '@core/auth/auth.service';
import { CardComponent, PageHeaderComponent } from '@shared';

/** Feature de ejemplo protegida por authGuard. Reemplazar con el dashboard real del proyecto. */
@Component({
  selector: 'app-dashboard',
  imports: [TranslatePipe, CardComponent, PageHeaderComponent],
  template: `
    <div class="p-6">
      <app-page-header
        [title]="'dashboard.title' | translate"
        [subtitle]="'dashboard.welcome' | translate: { name: auth.user()?.name }"
      />
      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        @for (stat of stats; track stat.key) {
          <app-card>
            <p class="text-sm text-surface-700 dark:text-surface-200">
              {{ 'dashboard.stats.' + stat.key | translate }}
            </p>
            <p class="mt-2 text-3xl font-bold">{{ stat.value }}</p>
          </app-card>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  protected readonly auth = inject(AuthService);
  protected readonly stats = [
    { key: 'users', value: 128 },
    { key: 'orders', value: 42 },
    { key: 'revenue', value: '$ 3.2M' }
  ];
}
