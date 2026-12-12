import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingService } from '@core/services/loading.service';
import { ThemeService } from '@core/services/theme.service';
import { ToastContainerComponent } from '@shared';

/** Raíz: solo el router, la barra de carga global y los toasts. El layout lo definen las rutas. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastContainerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  protected readonly loading = inject(LoadingService);
  // Se inyecta aquí para aplicar el tema guardado desde el arranque.
  private readonly theme = inject(ThemeService);
}
