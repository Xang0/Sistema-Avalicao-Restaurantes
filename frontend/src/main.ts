/**
 * Ponto de entrada da aplicação Angular no navegador.
 * Monta o AppComponent em <app-root> e carrega providers globais (rotas, HTTP, interceptor).
 */
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
