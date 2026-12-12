import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Contenedor con estilo de tarjeta.
 * Slots: [card-header], contenido por defecto y [card-footer].
 */
@Component({
  selector: 'app-card',
  template: `
    <section
      class="rounded-2xl border border-surface-200 bg-surface-0 shadow-sm dark:border-surface-700 dark:bg-surface-900"
    >
      @if (title()) {
        <header class="border-b border-surface-200 px-6 py-4 dark:border-surface-700">
          <h2 class="text-lg font-semibold">{{ title() }}</h2>
        </header>
      }
      <ng-content select="[card-header]" />
      <div class="px-6 py-5"><ng-content /></div>
      <ng-content select="[card-footer]" />
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardComponent {
  readonly title = input<string>();
}
