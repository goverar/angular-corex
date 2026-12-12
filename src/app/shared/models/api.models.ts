/** Respuesta paginada estándar (compatible con la paginación de Django REST Framework). */
export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/** Forma típica de un error de validación del backend: { campo: ["mensaje"] }. */
export type ValidationErrors = Record<string, string[]>;
