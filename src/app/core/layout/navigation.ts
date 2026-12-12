export interface NavItem {
  /** Clave de traducción. */
  labelKey: string;
  route: string;
  /** Si se define, el ítem solo se muestra con sesión iniciada. */
  requiresAuth?: boolean;
  /** Si se define, el usuario debe tener al menos uno de estos roles. */
  roles?: string[];
}

/** Menú lateral. Agregar aquí cada feature nueva. */
export const NAV_ITEMS: NavItem[] = [
  { labelKey: 'nav.home', route: '/' },
  { labelKey: 'nav.dashboard', route: '/dashboard', requiresAuth: true }
];
