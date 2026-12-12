import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Layout vacío y centrado: login, registro, recuperación de contraseña. */
@Component({
  selector: 'app-blank-layout',
  imports: [RouterOutlet],
  template: `
    <main
      class="flex min-h-screen items-center justify-center bg-surface-100 p-4 dark:bg-surface-900"
    >
      <router-outlet />
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlankLayoutComponent {}
