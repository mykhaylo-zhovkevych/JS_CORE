import { inject } from "@angular/core";
// import the class too, otherwise `Permissions` is the browser's global DOM type
import { Permission, Permissions } from "../../pages/services/permissions";
import { CanActivateFn, Router } from "@angular/router";

export function hasPermission(permission: Permission): CanActivateFn {
  return () => {
    const permissions = inject(Permissions);
    const router = inject(Router);

    if (!permissions.has(permission)) {
      // UrlTree instead of router.navigate(): navigate() returns a Promise that is not "false", so the guard's answer was unclear
      return router.createUrlTree(['/unauthorized']);
    }

    return true;
  };
}
