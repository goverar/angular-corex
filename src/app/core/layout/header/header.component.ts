import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AuthService } from '@core/auth/auth.service';
import { APP_CONFIG } from '@core/config/app-config.token';
import { LanguageService } from '@core/i18n/language.service';
import { ThemeService } from '@core/services/theme.service';
import { AppLanguage } from '@env/environment.model';

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  protected readonly auth = inject(AuthService);
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly appName = inject(APP_CONFIG).appName;
  private readonly router = inject(Router);

  /** Muestra el botón ☰ que abre el sidebar (solo con sesión iniciada). */
  readonly showMenuToggle = input(false);
  readonly menuToggle = output<void>();

  protected changeLanguage(event: Event): void {
    this.language.use((event.target as HTMLSelectElement).value as AppLanguage);
  }

  protected logout(): void {
    this.auth.logout();
    void this.router.navigate(['/auth/login']);
  }
}
