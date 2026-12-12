import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

/**
 * Layout principal: header + sidebar + contenido.
 * El sidebar (y el botón ☰ del header) solo se muestran con sesión iniciada.
 */
@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, HeaderComponent, SidebarComponent],
  template: `
    <div class="flex min-h-screen flex-col">
      <app-header
        [showMenuToggle]="auth.isAuthenticated()"
        (menuToggle)="sidebarOpen.set(!sidebarOpen())"
      />
      <div class="flex flex-1">
        @if (auth.isAuthenticated()) {
          <app-sidebar [open]="sidebarOpen()" (navigate)="sidebarOpen.set(false)" />
          @if (sidebarOpen()) {
            <button
              type="button"
              aria-hidden="true"
              tabindex="-1"
              class="fixed inset-0 z-10 bg-black/30 lg:hidden"
              (click)="sidebarOpen.set(false)"
            ></button>
          }
        }
        <main class="min-w-0 flex-1 dark:bg-surface-800 dark:text-surface-100">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainLayoutComponent {
  protected readonly auth = inject(AuthService);
  protected readonly sidebarOpen = signal(false);
}
