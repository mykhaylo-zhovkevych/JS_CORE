import { HttpClient } from '@angular/common/http';
import { computed, DOCUMENT, inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, exhaustMap, fromEvent, map, merge, Observable, retry, startWith, Subject, switchMap, tap, timer } from 'rxjs';
import { NewTimeOffRequest, TimeOffRequest } from '../../../shared/types/time-off-request.type';

@Injectable({
  providedIn: 'root',
})
export class TimeOffFeed {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);
  private readonly refresh$ = new Subject<void>();

  private readonly tabVisible$ = fromEvent(this.document, 'visibilitychange').pipe(
    map(() => this.document.visibilityState === 'visible'),
    startWith(this.document.visibilityState === 'visible'),
  );

  readonly requests = toSignal(
    this.tabVisible$.pipe(
      switchMap((visible) => (visible ? merge(timer(0, 10_000), this.refresh$) : EMPTY)),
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

  add(request: NewTimeOffRequest): Observable<TimeOffRequest> {
    return this.http.post<TimeOffRequest>('/api/time-off', request).pipe(tap(() => this.refresh$.next()));
  }

  setStatus(id: number, status: 'Approved' | 'Rejected'): Observable<TimeOffRequest> {
    return this.http.patch<TimeOffRequest>(`/api/time-off/${id}`, { status }).pipe(tap(() => this.refresh$.next()));
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`/api/time-off/${id}`).pipe(tap(() => this.refresh$.next()));
  }
}
