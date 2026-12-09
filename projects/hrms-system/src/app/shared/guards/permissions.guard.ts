import { inject } from "@angular/core";
// import the class too, otherwise `Permissions` is the browser's global DOM type
import { Permission, Permissions } from "../../pages/services/permissions";
import { CanActivateFn, Router } from "@angular/router";

export function hasPermission(permission: Permission): CanActivateFn {
  return () => {
    const permissions = inject(Permissions);
    const router = inject(Router);

    if (!permissions.has(permission)) {
      return router.createUrlTree(['/unauthorized']);
    }

    return true;
  };
}

export function hasAnyPermission(...required: Permission[]): CanActivateFn {
  return () => {
    const permissions = inject(Permissions);
    const router = inject(Router);

    return required.some((permission) => permissions.has(permission)) || router.createUrlTree(['/unauthorized']);
  };
}
