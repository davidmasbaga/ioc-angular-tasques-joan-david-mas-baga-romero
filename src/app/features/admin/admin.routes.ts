import { Routes } from '@angular/router';
import { AdminPage } from '../../pages/admin-page/admin-page.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminPage,
    data: { breadcrumb: 'Administració' },
  },
];