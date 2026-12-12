import { AppEnvironment } from './environment.model';

/** Configuración de desarrollo. Reemplaza a environment.ts en `ng serve`. */
export const environment: AppEnvironment = {
  production: false,
  appName: 'Corex (dev)',
  apiUrl: 'http://localhost:8000/api',
  defaultLanguage: 'es',
  supportedLanguages: ['es', 'en'],
  enableDebugLogs: true,
  mockAuth: true
};
