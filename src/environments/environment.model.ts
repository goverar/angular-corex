export type AppLanguage = 'es' | 'en';

export interface AppEnvironment {
  production: boolean;
  appName: string;
  /** URL base del backend (Django / FastAPI). Sin "/" final. */
  apiUrl: string;
  defaultLanguage: AppLanguage;
  supportedLanguages: AppLanguage[];
  enableDebugLogs: boolean;
  /**
   * Si es true, AuthService simula el login sin backend (solo para desarrollo/demos).
   * Nunca activarlo en producción.
   */
  mockAuth: boolean;
}
