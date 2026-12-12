import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AuthService } from '@core/auth/auth.service';
import { NAV_ITEMS } from '../navigation';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidebarComponent {
  private readonly auth = inject(AuthService);

  readonly open = input(false);
  readonly navigate = output<void>();

  protected readonly items = computed(() =>
    NAV_ITEMS.filter(item => {
      if (item.requiresAuth && !this.auth.isAuthenticated()) return false;
      if (item.roles?.length && !this.auth.hasRole(...item.roles)) return false;
      return true;
    })
  );
}
