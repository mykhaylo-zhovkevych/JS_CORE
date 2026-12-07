import { inject } from "@angular/core";
import { Employee, Employees } from "../../pages/services/employees";
import { ActivatedRouteSnapshot, ResolveFn } from "@angular/router";

export const employeeDetailsResolver: ResolveFn<Employee> = (route: ActivatedRouteSnapshot) => {
  const employeeService = inject(Employees);

  const id = Number(route.paramMap.get('id'));
  if (isNaN(id)) {
    throw new Error('Invalid employee ID');
  }

  return employeeService.getEmployeeById(id);
}
