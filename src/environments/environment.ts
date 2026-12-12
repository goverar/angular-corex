import { AppEnvironment } from './environment.model';

/** Configuración de producción. Se usa por defecto en `ng build`. */
export const environment: AppEnvironment = {
  production: true,
  appName: 'Corex',
  apiUrl: '/api',
  defaultLanguage: 'es',
  supportedLanguages: ['es', 'en'],
  enableDebugLogs: false,
  mockAuth: false
};
