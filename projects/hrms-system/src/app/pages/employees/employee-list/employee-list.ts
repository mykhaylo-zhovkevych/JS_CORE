import { AsyncPipe, DatePipe, NgComponentOutlet } from '@angular/common';
import { Component, Type, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Constants } from '../../../shared/constants';
import { LoadingDirective } from '../../../shared/directives/loader-directive';
import { TruncateDirective } from '../../../shared/directives/truncate-directive';
import { Employees } from '../../services/employees';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-employee-list',
  imports: [AsyncPipe, DatePipe, NgComponentOutlet, RouterLink, TruncateDirective, LoadingDirective],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  private readonly employeeService = inject(Employees);

  protected readonly constants = inject(Constants);
  protected readonly today = new Date();

  protected readonly employeesLoading = signal(true);
  // protected readonly employees$ = this.employeeService
  //   .getEmployees()
  //   .pipe(finalize(() => this.employeesLoading.set(false)));

  protected readonly employees = rxResource({
    stream: () => this.employeeService.getEmployees().pipe(),
    defaultValue: [],
  });

  protected readonly confirmDialog = signal<Type<unknown> | null>(null);

  protected async showConfirmationDialog(): Promise<void> {
    const dialog = await import('../../../shared/components/confirmation-dialog/confirmation-dialog').then(
      (m) => m.ConfirmationDialog,
    );
    this.confirmDialog.set(dialog);
  }
}
