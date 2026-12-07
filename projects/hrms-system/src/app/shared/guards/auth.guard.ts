import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { isAuth } from '../functions/auth';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const isAuthenticated = isAuth();

  // OLD (book, Observable): return authService.isAuth$.pipe(map((isAuth) => isAuth || router.createUrlTree(['/unauthorized'])));
  // NEW (signal): just call the signal, isAuth() reads the current value
  //   (isAuth.apply(cb) was Function.prototype.apply: it read the signal and never ran the callback)
  // return a UrlTree instead of router.navigate() + false: the router does the redirect itself
  return isAuthenticated() ? true : router.createUrlTree(['/unauthorized']);
}
