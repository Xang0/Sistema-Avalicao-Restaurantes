/**
 * Configuração global da aplicação (providers Angular 19).
 * Define roteamento, HttpClient e interceptor que envia o token em toda requisição.
 */
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { authInterceptor } from './core/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // withInterceptors: authInterceptor adiciona Authorization: Token <chave>
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
