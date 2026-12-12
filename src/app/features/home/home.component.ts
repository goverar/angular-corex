import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  protected readonly resources = [
    { key: 'cli', url: 'https://angular.dev/tools/cli' },
    { key: 'languageService', url: 'https://angular.dev/tools/language-service' },
    { key: 'devtools', url: 'https://angular.dev/tools/devtools' }
  ];

  protected readonly stack = [
    'styles',
    'routing',
    'i18n',
    'http',
    'auth',
    'state',
    'testing',
    'linting'
  ];
}
