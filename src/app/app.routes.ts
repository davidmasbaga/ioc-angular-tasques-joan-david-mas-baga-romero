import { Routes } from '@angular/router';

export const routes: Routes = [
   { path: '', pathMatch: 'full', redirectTo: 'tasques' },

  {
    path: 'tasques',
    loadComponent: () =>
      import('./pages/tasques-page/tasques-page.component')
        .then((m) => m.TasquesPage),
    data: { breadcrumb: 'Tasques' },
  },
  {
    path: 'tasques/:id',
    loadComponent: () =>
      import('./pages/detall-page/detall-page.component')
        .then((m) => m.DetallPage),
    data: { breadcrumb: 'Detall' },
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login-page/login-page.component')
        .then((m) => m.LoginPage),
    data: { breadcrumb: 'Inici de sessió' },
  },
   {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin-page/admin-page.component')
        .then((m) => m.AdminPage),
    data: { breadcrumb: 'Administració' },
  },
   {
    path: 'estadistiques',
    loadComponent: () =>
      import('./pages/estadistiques-page/estadistiques-page.component')
        .then((m) => m.EstadistiquesPage),
    data: { breadcrumb: 'Estadístiques' },
  },

  { path: '**', redirectTo: 'tasques' }
]
