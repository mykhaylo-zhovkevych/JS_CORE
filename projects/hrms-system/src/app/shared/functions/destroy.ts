import { DestroyRef, inject } from '@angular/core';
import { Observable } from 'rxjs';

export function injectDestroy(destroyRef: DestroyRef = inject(DestroyRef)): Observable<void> {
  return new Observable<void>((subscriber) => {
    const notify = () => {
      subscriber.next();
      subscriber.complete();
    };

    if (destroyRef.destroyed) {
      notify();
      return;
    }

    // THis is a reference of the destroyedRef to the destruction of the cotnext in which the functuon is invoked.
    return destroyRef.onDestroy(notify);
  });
}
