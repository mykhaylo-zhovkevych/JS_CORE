import { HttpClient } from '@angular/common/http';
import { computed, DOCUMENT, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, exhaustMap, fromEvent, map, retry, startWith, switchMap, timer } from 'rxjs';
import { TimeOffRequest } from '../../../shared/types/time-off-request.type';

@Injectable({
  providedIn: 'root',
})
export class TimeOffFeed {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);

  private readonly tabVisible$ = fromEvent(this.document, 'visibilitychange').pipe(
    map(() => this.document.visibilityState === 'visible'),
    startWith(this.document.visibilityState === 'visible'),
  );

  readonly requests = toSignal(
    this.tabVisible$.pipe(
      switchMap((visible) => (visible ? timer(0, 10_000) : EMPTY)),
      exhaustMap(() =>
        this.http.get<TimeOffRequest[]>('/api/time-off').pipe(
          retry({ count: 3, delay: 2_000 }),
          catchError(() => EMPTY),
        ),
      ),
    ),
    { initialValue: [] as TimeOffRequest[] },
  );

  readonly rejectedCount = computed(() => this.requests().filter((r) => r.status === 'Rejected').length);
}
