import { Routes } from '@angular/router';
import { hasAnyPermission } from '../../shared/guards/permissions.guard';
import { ProjectDetails } from './project-details/project-details';
import { ProjectList } from './project-list/project-list';

export const routes: Routes = [
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  { path: 'projects', component: ProjectList },
  { path: 'projects/:id', component: ProjectDetails },
  {
    path: 'time',
    canActivate: [hasAnyPermission('ApproveTimeOff', 'RequestTimeOff')],
    loadChildren: () => import('../time/time.routes').then((m) => m.routes),
  },
];
