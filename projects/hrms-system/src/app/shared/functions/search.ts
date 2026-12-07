import { FormControl } from '@angular/forms';
import { debounceTime, takeUntil } from 'rxjs';
import { injectDestroy } from './destroy';

export function createSearch<T>(control: FormControl<T>) {
  return control.valueChanges.pipe(
    debounceTime(500),
    takeUntil(injectDestroy()),
  );
}
