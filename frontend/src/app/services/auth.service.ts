/**
 * Serviço de autenticação — cadastro, login, logout e estado do usuário logado.
 * Persiste token e usuário no localStorage para manter sessão ao recarregar a página.
 */
import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AuthResponse, User } from '../models/restaurant.model';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  /** Signal reativo: o menu (AppComponent) atualiza quando o usuário muda */
  readonly currentUser = signal<User | null>(this.loadUser());

  constructor(private http: HttpClient) {}

  /** POST /api/auth/register/ */
  register(username: string, password: string) {
    return this.http.post<{ username: string }>(`${this.apiUrl}/auth/register/`, {
      username,
      password,
    });
  }

  /** POST /api/auth/login/ — salva token para o authInterceptor usar */
  login(username: string, password: string) {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/login/`, { username, password })
      .pipe(tap((res) => this.persistSession(res)));
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUser.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  /** is_staff veio do backend no login — define se o menu Admin aparece */
  isAdmin(): boolean {
    return !!this.currentUser()?.is_staff;
  }

  /** GET /api/auth/me/ — opcional, para atualizar dados do usuário */
  refreshMe() {
    return this.http.get<User>(`${this.apiUrl}/auth/me/`).pipe(
      tap((user) => {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this.currentUser.set(user);
      })
    );
  }

  private persistSession(res: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    this.currentUser.set(res.user);
  }

  private loadUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}
