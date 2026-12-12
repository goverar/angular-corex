import { HttpContext, HttpContextToken } from '@angular/common/http';

/** Si es true, la petición no activa el indicador global de carga. */
export const SKIP_LOADING = new HttpContextToken<boolean>(() => false);

/** Si es true, los errores de la petición no generan un toast automático. */
export const SKIP_ERROR_TOAST = new HttpContextToken<boolean>(() => false);

/** Atajo: `http.get(url, { context: silent() })`. */
export const silent = (): HttpContext =>
  new HttpContext().set(SKIP_LOADING, true).set(SKIP_ERROR_TOAST, true);
