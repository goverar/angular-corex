import { HttpBackend, HttpClient } from '@angular/common/http';
import { EnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { TranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { LanguageService } from './language.service';

/**
 * Carga public/i18n/<lang>.json con un HttpClient que NO pasa por los interceptores
 * (sin token, sin loader global, sin toasts de error).
 */
export function translateLoaderFactory(backend: HttpBackend): TranslateLoader {
  return new TranslateHttpLoader(new HttpClient(backend), './i18n/', '.json');
}

/** Registra ngx-translate y fija el idioma inicial antes del primer render. */
export function provideI18n(): EnvironmentProviders[] {
  return [
    provideTranslateService({
      loader: { provide: TranslateLoader, useFactory: translateLoaderFactory, deps: [HttpBackend] }
    }),
    provideAppInitializer(() => inject(LanguageService).init())
  ];
}
