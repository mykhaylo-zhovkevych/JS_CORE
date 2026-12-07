import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './shared/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // without this, every inject(HttpClient) (Auth, Employees) throws NullInjectorError,
    // and the authInterceptor is never used unless it is registered here
    // OLD (NgModule): imports: [HttpClientModule] + { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
    // NEW (standalone): provideHttpClient(withInterceptors([fnInterceptor])); withFetch() is recommended for SSR
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    provideRouter(routes, withComponentInputBinding())
  ]
};
