import { Injectable, computed, inject, signal } from '@angular/core';
import { ApiService } from '@core/http/api.service';
import { APP_CONFIG } from '@core/config/app-config.token';
import { StorageService } from '@core/services/storage.service';
import { Observable, delay, map, of, tap } from 'rxjs';
import { LoginCredentials, LoginResponse, Session, User } from './auth.models';

const SESSION_KEY = 'session';

/**
 * Estado de autenticación basado en signals.
 * La sesión se persiste en localStorage para sobrevivir recargas.
 * Si el backend usa cookies httpOnly, reemplazar la persistencia del token aquí.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly storage = inject(StorageService);
  private readonly config = inject(APP_CONFIG);

  private readonly session = signal<Session | null>(this.storage.get<Session>(SESSION_KEY));

  readonly user = computed<User | null>(() => this.session()?.user ?? null);
  readonly token = computed<string | null>(() => this.session()?.token ?? null);
  readonly isAuthenticated = computed(() => this.session() !== null);

  login(credentials: LoginCredentials): Observable<User> {
    const request$ = this.config.mockAuth
      ? this.mockLogin(credentials)
      : this.api.post<LoginResponse>('auth/login', credentials);

    return request$.pipe(
      tap(res => this.setSession({ token: res.access, user: res.user })),
      map(res => res.user)
    );
  }

  logout(): void {
    this.session.set(null);
    this.storage.remove(SESSION_KEY);
  }

  hasRole(...roles: string[]): boolean {
    const userRoles = this.user()?.roles ?? [];
    return roles.some(role => userRoles.includes(role));
  }

  /** Recarga el usuario desde el backend (útil tras editar perfil). */
  refreshUser(): Observable<User> {
    return this.api.get<User>('auth/me').pipe(
      tap(user => {
        const token = this.token();
        if (token) this.setSession({ token, user });
      })
    );
  }

  private setSession(session: Session): void {
    this.session.set(session);
    this.storage.set(SESSION_KEY, session);
  }

  private mockLogin({ email }: LoginCredentials): Observable<LoginResponse> {
    return of({
      access: 'mock-token',
      user: { id: '1', name: email.split('@')[0], email, roles: ['admin'] }
    }).pipe(delay(400));
  }
}
