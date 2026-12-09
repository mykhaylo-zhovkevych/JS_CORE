import { Routes } from "@angular/router";
import { EmployeeList } from "./employee-list/employee-list";
import { hasPermission } from "../../shared/guards/permissions.guard";
import { EditEmployee } from "./edit-employee/edit-employee";
import { CreateEmployee } from "./create-employee/create-employee";
import { EmployeeDetails } from "./employee-details/employee-detail";
import { employeeDetailsResolver } from "../../shared/resolvers/employee-details.resolver";



export const routes: Routes = [
  { path: 'list', component: EmployeeList },
  {
    path: 'details/:id',
    component: EmployeeDetails,
    resolve: { employee: employeeDetailsResolver },
  },
  {
    path: 'create',
    component: CreateEmployee,
    canActivate: [hasPermission('CreateEmployee')]
  },
  {
    path: 'edit/:id',
    component: EditEmployee,
    canActivate: [hasPermission('EditEmployeeGeneralDetails'), hasPermission('EditEmployeePrivateDetails')]
  },
  {
    path: 'details/:id/time',
    data: { mode: 'self' },
    loadChildren: () => import('../time/time.routes').then((m) => m.routes),
  },
];
