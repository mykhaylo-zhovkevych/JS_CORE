import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  position: 'Developer' | 'Designer' | 'Manager' | 'QA' | 'HR';
  level: 'Junior' | 'Mid' | 'Senior' | 'Lead';
  department: Omit<Employeedepartment, 'id'>;
  isAvailable: boolean;
  profilePicture: string;

}

export type Employeedepartment = {
  id: number;
  name: string;
  description: string;
}


@Injectable()
export class Employees {
  private readonly http = inject(HttpClient);

  public getEmployees() {
    return this.http.get<Employee[]>('/api/employees');
  }

  public getEmployeeById(id: number) {
    return this.http.get<Employee>(`/api/employees/${id}`);
  }

  public createEmployee(employee: Omit<Employee, 'id'>) {
    return this.http.post<Employee>('/api/employees', employee);
  }

  public updateEmployeeById(id: number, employee: Omit<Employee, 'id'>) {
    return this.http.put<Employee>(`/api/employees/${id}`, employee);
  }

  public deleteEmployeeById(id: number) {
    return this.http.delete(`/api/employees/${id}`);
  }

}
