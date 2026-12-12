import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '@shared';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TranslatePipe, ButtonComponent],
  template: `
    <div class="flex flex-col items-center gap-4 px-6 py-24 text-center">
      <p class="text-6xl font-bold text-primary-600">404</p>
      <h1 class="text-2xl font-semibold">{{ 'notFound.title' | translate }}</h1>
      <p class="text-surface-700 dark:text-surface-200">{{ 'notFound.body' | translate }}</p>
      <a app-button routerLink="/">{{ 'notFound.back' | translate }}</a>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotFoundComponent {}
