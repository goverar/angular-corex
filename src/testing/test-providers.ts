import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { EnvironmentProviders, Provider } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { APP_CONFIG } from '@core/config/app-config.token';
import { AppEnvironment } from '@env/environment.model';

export const TEST_CONFIG: AppEnvironment = {
  production: false,
  appName: 'Corex',
  apiUrl: 'http://api.test',
  defaultLanguage: 'es',
  supportedLanguages: ['es', 'en'],
  enableDebugLogs: false,
  mockAuth: false
};

/** Providers comunes para tests de componentes y servicios. */
export function provideTesting(
  config: Partial<AppEnvironment> = {}
): (Provider | EnvironmentProviders)[] {
  return [
    provideRouter([]),
    provideHttpClient(),
    provideHttpClientTesting(),
    provideTranslateService(),
    { provide: APP_CONFIG, useValue: { ...TEST_CONFIG, ...config } }
  ];
}
