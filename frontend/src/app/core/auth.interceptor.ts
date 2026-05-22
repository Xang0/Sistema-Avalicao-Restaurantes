/**
 * Interceptor HTTP — adiciona o token de autenticação em todas as requisições.
 * O Django REST Framework espera: Authorization: Token <chave>
 * Usado automaticamente em login, avaliações e cadastro de restaurante (admin).
 */
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.getToken();
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Token ${token}` },
    });
  }
  return next(req);
};
