import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Título de página con subtítulo opcional y slot para acciones (botones) a la derecha. */
@Component({
  selector: 'app-page-header',
  template: `
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">{{ title() }}</h1>
        @if (subtitle()) {
          <p class="mt-1 text-surface-700 dark:text-surface-200">{{ subtitle() }}</p>
        }
      </div>
      <div class="flex gap-2"><ng-content /></div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
