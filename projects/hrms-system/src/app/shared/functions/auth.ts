import { inject, Signal } from '@angular/core';
import { Auth } from '../../pages/services/auth';

export function isAuth(): Signal<boolean> {
  return inject(Auth).isAuth;
}
