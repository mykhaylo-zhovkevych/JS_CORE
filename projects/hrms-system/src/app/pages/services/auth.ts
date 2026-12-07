import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
// without importing Permissions (the class), TS used the browser's global DOM `Permissions` type
import { Permission, Permissions } from './permissions';
import { tap } from 'rxjs/operators';

const TOKEN_KEY = 'hrms.token';

export interface Credentials {
  email: string;
  password: string;
}

export interface NewUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  permissions: Permission[];
}

export type Session = { token: string; permissions: Permission[] };


@Injectable({
  providedIn: 'root',
})
export class Auth {

  private readonly http = inject(HttpClient);
  private readonly permissions = inject(Permissions);

  // SSR: on the server (prerender) there is no localStorage, only read it in the browser
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly token = signal<string | null>(this.isBrowser ? localStorage.getItem(TOKEN_KEY) : null);

  public readonly isAuth = computed(() => this.token() !== null);

  public login(credentials: Credentials) {
    return this.http.post<Session>('/api/login', credentials).pipe(tap(session => this.startSession(session)));
  }

  public logout() {
    return this.http.post('/api/logout', {}).pipe(
      tap(() => {
        this.setToken(null);
        this.permissions.clear();
      })
    );
  }


  public register(user: NewUser) {
    return this.http.post<Session>('/api/register', user).pipe(tap(session => this.startSession(session)));
  }

  private startSession(session: Session) {
    this.setToken(session.token);
    this.permissions.set(session.permissions);
  }

  public getToken(): string | null {
    return this.token();
  }

  private setToken(token: string | null): void {
    if (token === null) {
      localStorage.removeItem(TOKEN_KEY);
    } else {
      localStorage.setItem(TOKEN_KEY, token);
    }
    this.token.set(token);
  }

}
