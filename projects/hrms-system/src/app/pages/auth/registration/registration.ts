import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Permission } from '../../services/permissions';
import { Role, RolePermissions, Roles } from '../../services/roles';

const PERMISSION_LABELS: Record<Permission, string> = {
  ViewEmployees: "View Employees",
  CreateEmployee: "Create Employees",
  EditEmployeeGeneralDetails: "Edit Employee General Details",
  EditEmployeePrivateDetails: "Edit Employee Private Details",
  DeleteEmployee: "Delete Employee",
  ApproveTimeOff: "Approve Time Off",
  RequestTimeOff: "Request Time Off",
}

const PERMISSIONS = Object.keys(PERMISSION_LABELS) as Permission[];

const passwordsMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null =>
  group.get("password")?.value === group.get("confirmPassword")?.value ? null : { passwordsDontMatch: true };

const privateNeedsGeneral: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const selected = group.value as Record<Permission, boolean>;
  return selected.EditEmployeePrivateDetails && !selected.EditEmployeeGeneralDetails ? { privateNeedsGeneral: true } : null;
}
const toList = (selected: Record<Permission, boolean>): Permission[] => PERMISSIONS.filter( p => selected[p]);

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  private readonly rolePermissions = toSignal(inject(Roles).getRoles(), { initialValue: {} as RolePermissions });
  protected readonly roles = computed(() => Object.keys(this.rolePermissions()));
  protected readonly permissionOptions = PERMISSIONS.map((key) => ({ value: key, label: PERMISSION_LABELS[key] }));


  protected readonly form = this.fb.group({
    account: this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
    }),
    passwords: this.fb.group({
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(50)]],
      confirmPassword: ['', Validators.required],
    },
    {
      validators: passwordsMatch,
    }),
    role: this.fb.control<Role | 'Custom'>('Viewer', Validators.required),
    permissions: this.fb.group(
      {
        ViewEmployees: [true, Validators.requiredTrue],
        CreateEmployee: [false],
        EditEmployeeGeneralDetails: [false],
        EditEmployeePrivateDetails: [false],
        DeleteEmployee: [false],
        ApproveTimeOff: [false],
        RequestTimeOff: [true],
      } satisfies Record<Permission, unknown>,
      {
        validators: privateNeedsGeneral,
      }
    ),
  });

  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);

  // not clear why this must be setted in the constructor
  constructor() {
    this.form.controls.role.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((role) => this.applyRole(role));

    this.form.controls.permissions.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.form.controls.role.setValue(this.matchingRole(), { emitEvent: false }));
  }

  protected showError(path: string, error: string): boolean {
    const control = this.form.get(path);
    return !!control && control.hasError(error);
  }


  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

     const { account, passwords, permissions} = this.form.getRawValue();
     this.saving.set(true);
     this.error.set(null);

     this.auth.register({
      ...account, password: passwords.password, permissions: toList(permissions),
     }).subscribe({
      next: () => this.router.navigate(['/employees/list']),
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.error.set(err.message);
      },
     });
  }

  private applyRole(role: Role | 'Custom'): void {
    const allRoles = this.rolePermissions();
    const granted = allRoles[role];
    if (role === 'Custom' || !granted) {
      return;
    }
    this.form.controls.permissions.setValue(
      Object.fromEntries(PERMISSIONS.map((p) => [p, granted.includes(p)])) as Record<Permission, boolean>,
    );
  }

  private matchingRole(): Role | 'Custom' {
    const selected = toList(this.form.controls.permissions.getRawValue());
    const rolePermissions = this.rolePermissions();
    const match = this.roles().find(
      (role) => rolePermissions[role].length === selected.length && rolePermissions[role].every((p) => selected.includes(p))
    );
    return match ?? 'Custom';
  }
};
