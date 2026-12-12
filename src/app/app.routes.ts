import { Routes } from '@angular/router';
import { authGuard, guestGuard } from '@core/auth/auth.guards';
import { BlankLayoutComponent } from '@core/layout/blank-layout/blank-layout.component';
import { MainLayoutComponent } from '@core/layout/main-layout/main-layout.component';

/**
 * Rutas raíz. Cada feature se carga de forma diferida (lazy) con loadComponent o loadChildren.
 * Para una feature con varias pantallas, crear `features/<nombre>/<nombre>.routes.ts`
 * y referenciarla con `loadChildren: () => import('...').then(m => m.ROUTES)`.
 */
export const routes: Routes = [
  {
    path: 'auth',
    component: BlankLayoutComponent,
    canMatch: [guestGuard],
    children: [
      {
        path: 'login',
        title: 'Login',
        loadComponent: () =>
          import('@features/auth/login/login.component').then(m => m.LoginComponent)
      },
      { path: '', pathMatch: 'full', redirectTo: 'login' }
    ]
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Corex',
        loadComponent: () => import('@features/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'dashboard',
        title: 'Dashboard',
        canMatch: [authGuard],
        loadComponent: () =>
          import('@features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: '**',
        title: '404',
        loadComponent: () =>
          import('@features/not-found/not-found.component').then(m => m.NotFoundComponent)
      }
    ]
  }
];
