import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FileUpload } from '../../../shared/components/file-upload/file-upload';
import { Employee, Employees } from '../../services/employees';

@Component({
  selector: 'app-create-employee',
  imports: [FormsModule, RouterLink, FileUpload],
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.css',
})
export class CreateEmployee {

  private readonly employeeService = inject(Employees);
  private readonly router = inject(Router);

  protected readonly positions: Employee['position'][] = ['Manager', 'Developer', 'Designer', 'QA', 'HR'];
  protected readonly levels: Employee['level'][] = ['Junior', 'Mid', 'Senior', 'Lead'];

  protected employee: Omit<Employee, 'id'> = {
    firstName: '',
    lastName: '',
    email: '',
    position: 'Developer',
    level: 'Junior',
    department: {
      name: '',
      description: ''
    },
    isAvailable: false,
    profilePicture: ''
  };

  protected readonly saving = signal(false);
  protected readonly error =signal<string | null>(null);

  protected save(): void {
    this.saving.set(true);
    this.error.set(null);

    this.employeeService.createEmployee(this.employee).subscribe({
      next: (created) => this.router.navigate(['/employees/details', created.id]),
      error: (err: unknown) => {
        this.error.set(err instanceof Error ? err.message : 'An unknown error occurred');
        this.saving.set(false);
      },
    });
  }
}
