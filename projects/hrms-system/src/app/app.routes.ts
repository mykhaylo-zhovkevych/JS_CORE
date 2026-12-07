import { Routes } from '@angular/router';
import { Login } from './pages/login';
import { Employees } from './pages/services/employees';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [

  {path: '', redirectTo: 'login', pathMatch: 'full'},
  {path: 'login', component: Login},
  {path: 'unauthorized', loadComponent: () => import('./pages/auth/unauthorized/unauthorized').then((m) => m.Unauthorized)},
  {path: 'registration', loadComponent: () => import('./pages/auth/registration/registration').then((m) => m.Registration)},
  {
    path: 'employees',
    providers: [Employees],
    canActivate: [authGuard],
    // loadComponent -> ONE component; loadChildren -> an array of child Routes (m.routes)
    loadChildren: () => import('./pages/employees/employees.route').then((m) => m.routes),
  },
  {
    path: 'work',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/work/work.routes').then((m) => m.routes),
  },
  {
    path: 'recruitment',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/recruitment/recruitment.routes').then((m) => m.routes),
  }

];
