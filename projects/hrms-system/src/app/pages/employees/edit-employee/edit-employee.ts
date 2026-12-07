import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { disableWithout } from '../../../shared/functions/disable-without';
import { Employee, Employees } from '../../services/employees';

@Component({
  selector: 'app-edit-employee',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-employee.html',
  styleUrl: './edit-employee.css',
})
export class EditEmployee {

  private readonly employeeService = inject(Employees);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder).nonNullable;

  public readonly employee = input.required<Employee>();

  protected readonly positions: Employee['position'][] = ['Manager', 'Developer', 'Designer', 'QA', 'HR'];
  protected readonly levels: Employee['level'][] = ['Junior', 'Mid', 'Senior', 'Lead'];

  protected readonly form = this.fb.group({
    general: this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      position: this.fb.control<Employee['position']>('Developer', Validators.required),
      level: this.fb.control<Employee['level']>('Junior', Validators.required),
      isAvailable: false,
    }),
    private: this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      profilePicture: '',
    }),
  });

  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);

  constructor() {
    disableWithout(this.form.controls.general, 'EditEmployeeGeneralDetails');
    disableWithout(this.form.controls.private, 'EditEmployeePrivateDetails');

    effect(() => {
      const { firstName, lastName, position, level, isAvailable, email, profilePicture } = this.employee();
      this.form.reset({
        general: { firstName, lastName, position, level, isAvailable },
        private: { email, profilePicture },
      });
    });
  }

  protected showError(path: string, error: string): boolean {
    const control = this.form.get(path);
    return !!control && control.touched && control.hasError(error);
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { general, private: personal } = this.form.getRawValue();
    const { id, ...current } = this.employee();
    this.saving.set(true);
    this.error.set(null);

    this.employeeService.updateEmployeeById(id, { ...current, ...general, ...personal }).subscribe({
      next: (updated) => this.router.navigate(['/employees/details', updated.id]),
      error: (err: HttpErrorResponse) => {
        this.error.set(err.error?.message ?? err.message);
        this.saving.set(false);
      },
    });
  }
}
