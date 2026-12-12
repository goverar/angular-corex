# COREX

Arquitectura base de Surteck para aplicaciones Angular modulares y escalables. Se usa como punto de partida para proyectos SPA nuevos: trae resuelto lo transversal (auth, HTTP, errores, i18n, layout, tema) para que cada proyecto parta directo en sus features.

- Angular 20 (standalone components, signals, control flow `@if` / `@for`)
- TypeScript 5.9 · Node.js 22 LTS (Angular 20 requiere `^20.19`, `^22.12` o `^24`)
- Tailwind CSS v4 + SCSS, modo oscuro por clase
- @ngx-translate (español / inglés)
- ESLint + Prettier, Jasmine + Karma

## Primeros pasos

Usar Node 22 (`nvm use 22`). En macOS 12 (Monterey) Node 26+ no arranca, porque requiere macOS 13.5 o superior.

```bash
npm install
npm start          # http://localhost:4200 (usa environment.development.ts)
npm run build      # build de producción en dist/corex
npm run lint
npm test           # Karma en modo watch
npm run test:ci    # una sola corrida en Chrome headless
npm run format     # Prettier sobre src/
```

En desarrollo `mockAuth` está activo: el login acepta cualquier correo válido y una contraseña de 6+ caracteres, sin backend.

## Estructura

```
src/
├── environments/            Configuración por entorno (apiUrl, idiomas, mockAuth...)
├── tailwind.css             Tailwind + tokens de tema (@theme)
├── styles.scss              Estilos globales SCSS
├── styles/_variables.scss   Variables SCSS (breakpoints, medidas)
├── testing/                 Helpers para tests (provideTesting)
└── app/
    ├── app.config.ts        Providers globales: router, HTTP + interceptores, i18n, ErrorHandler
    ├── app.routes.ts        Rutas raíz con layouts y lazy loading
    ├── core/                Singletons de la app. No depende de features.
    │   ├── auth/            AuthService (signals), modelos, authGuard / guestGuard / roleGuard
    │   ├── config/          Token APP_CONFIG (inyecta el environment)
    │   ├── error/           GlobalErrorHandler
    │   ├── http/            ApiService, interceptores (auth, loading, error), HttpContext tokens
    │   ├── i18n/            provideI18n, LanguageService
    │   ├── layout/          MainLayout, BlankLayout, header, sidebar, navigation.ts
    │   └── services/        Logger, Storage, Notification (toasts), Loading, Theme
    ├── shared/              Piezas reutilizables sin estado de negocio. Se importa desde '@shared'.
    │   ├── ui/              button, card, spinner, page-header, toast-container
    │   └── models/          Tipos comunes (Paginated<T> compatible con DRF)
    └── features/            Una carpeta por funcionalidad, siempre lazy
        ├── home/
        ├── dashboard/       Ejemplo de ruta protegida
        ├── auth/login/
        └── not-found/
public/i18n/                 es.json, en.json
```

Reglas de dependencia: `features` puede usar `core` y `shared`; `shared` puede usar `core`; `core` no importa features. Una feature no importa otra feature.

### Alias de imports

| Alias          | Ruta                       |
| -------------- | -------------------------- |
| `@core/*`      | `src/app/core/*`           |
| `@shared`      | `src/app/shared/index.ts`  |
| `@shared/*`    | `src/app/shared/*`         |
| `@features/*`  | `src/app/features/*`       |
| `@env/*`       | `src/environments/*`       |

## Cómo se usa

### Agregar una feature

1. Crear `src/app/features/<nombre>/<nombre>.component.ts` (standalone, `OnPush`).
2. Registrar la ruta dentro del `MainLayoutComponent` en `app.routes.ts`:
   ```ts
   {
     path: 'clientes',
     canMatch: [authGuard],
     loadComponent: () => import('@features/clientes/clientes.component').then(m => m.ClientesComponent)
   }
   ```
   Si la feature tiene varias pantallas, crear `clientes.routes.ts` y usar `loadChildren`.
3. Agregar el ítem al menú en `core/layout/navigation.ts` y sus textos en `public/i18n/*.json`.

### Llamar al backend

Configura `apiUrl` en `src/environments/`. Los servicios de cada feature usan `ApiService` con rutas relativas:

```ts
@Injectable({ providedIn: 'root' })
export class ClientesService {
  private readonly api = inject(ApiService);
  list(page = 1) {
    return this.api.get<Paginated<Cliente>>('clientes/', { page });
  }
}
```

Los interceptores se encargan del resto:

- **auth**: agrega `Authorization: Bearer <token>` solo a peticiones hacia `apiUrl`.
- **loading**: activa la barra de carga global. Se omite con `SKIP_LOADING`.
- **error**: muestra un toast traducido según el código HTTP y, ante un 401, cierra sesión y redirige a login con `returnUrl`. Se omite con `SKIP_ERROR_TOAST`.

Para una petición silenciosa (ej. polling): `http.get(url, { context: silent() })`.

### Autenticación

`AuthService` espera que `POST {apiUrl}/auth/login` responda `{ access, user }` y que `GET {apiUrl}/auth/me` devuelva el usuario. Ajusta `core/auth/auth.models.ts` al contrato real del backend (Django / FastAPI). El estado se expone como signals: `user()`, `token()`, `isAuthenticated()`, y `hasRole(...)`.

Guards disponibles: `authGuard`, `guestGuard`, `roleGuard('admin', ...)`.

### Notificaciones

```ts
inject(NotificationService).success('clientes.saved'); // texto o clave i18n
```

### Tema y colores

Los colores del proyecto se definen como tokens en `src/tailwind.css` (`--color-primary-*`, `--color-surface-*`, estados). Al cambiarlos, cambian todas las utilidades (`bg-primary-600`, `text-surface-700`...) y las variables CSS. El modo oscuro se activa con la clase `dark` en `<html>` (lo maneja `ThemeService`).

## Server-Side Rendering (SSR) / Static Site Generation (SSG)

Por defecto, **SSR y SSG no están habilitados**, lo que mantiene el proyecto más ligero para aplicaciones SPA. Si un proyecto necesita SEO o prerenderizado:

```bash
npx ng add @angular/ssr
```

Al activarlo, revisar los accesos a `localStorage` y `window`: `StorageService` y `ThemeService` ya los encapsulan.

## Notas

- Angular 20 terminó su soporte LTS en noviembre de 2026. Para proyectos nuevos de largo plazo conviene planificar la actualización a Angular 21 (`npx ng update @angular/core@21 @angular/cli@21`).
- En producción el CSS crítico no se inyecta en línea (`inlineCritical: false`) porque Tailwind v4 genera CSS anidado que ese optimizador no procesa.
