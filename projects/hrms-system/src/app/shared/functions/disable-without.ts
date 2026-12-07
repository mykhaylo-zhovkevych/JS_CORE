import { effect, inject } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Permission, Permissions } from '../../pages/services/permissions';

export function disableWithout(control: AbstractControl, permission: Permission): void {
  const permissions = inject(Permissions);
  effect(() => (permissions.has(permission) ? control.enable() : control.disable()));
}
