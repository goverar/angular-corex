import { Injectable, inject, signal, DOCUMENT } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { APP_CONFIG } from '@core/config/app-config.token';
import { StorageService } from '@core/services/storage.service';
import { AppLanguage } from '@env/environment.model';

/**
 * Idioma activo. Orden de prioridad: preferencia guardada > idioma del navegador > default.
 * Las traducciones viven en public/i18n/<lang>.json.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly storage = inject(StorageService);
  private readonly document = inject(DOCUMENT);
  private readonly config = inject(APP_CONFIG);

  readonly supported = this.config.supportedLanguages;
  readonly current = signal<AppLanguage>(this.config.defaultLanguage);

  init(): void {
    this.translate.addLangs(this.supported);
    this.translate.setDefaultLang(this.config.defaultLanguage);
    this.use(this.resolveInitial());
  }

  use(lang: AppLanguage): void {
    this.translate.use(lang);
    this.current.set(lang);
    this.storage.set('lang', lang);
    this.document.documentElement.lang = lang;
  }

  private resolveInitial(): AppLanguage {
    const saved = this.storage.get<AppLanguage>('lang');
    if (saved && this.supported.includes(saved)) return saved;

    const browser = this.translate.getBrowserLang() as AppLanguage | undefined;
    if (browser && this.supported.includes(browser)) return browser;

    return this.config.defaultLanguage;
  }
}
