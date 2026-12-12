import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from '@core/auth/auth.service';
import { LoadingService } from '@core/services/loading.service';
import { NotificationService } from '@core/services/notification.service';
import { provideTesting } from '../../../testing/test-providers';
import { authInterceptor } from './auth.interceptor';
import { errorInterceptor, errorMessageKey } from './error.interceptor';
import { silent } from './http-context.tokens';
import { loadingInterceptor } from './loading.interceptor';

describe('interceptores HTTP', () => {
  let http: HttpClient;
  let backend: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        ...provideTesting(),
        provideHttpClient(
          withInterceptors([authInterceptor, loadingInterceptor, errorInterceptor])
        ),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
  });

  afterEach(() => backend.verify());

  function login(): void {
    auth.login({ email: 'a@b.cl', password: '123456' }).subscribe();
    backend.expectOne('http://api.test/auth/login').flush({
      access: 'tok',
      user: { id: '1', name: 'A', email: 'a@b.cl', roles: [] }
    });
  }

  it('agrega el token solo a peticiones de la API', () => {
    login();
    http.get('http://api.test/items').subscribe();
    http.get('https://otro.dominio/x').subscribe();

    expect(backend.expectOne('http://api.test/items').request.headers.get('Authorization')).toBe(
      'Bearer tok'
    );
    expect(backend.expectOne('https://otro.dominio/x').request.headers.has('Authorization')).toBe(
      false
    );
  });

  it('marca carga mientras la petición está en curso', () => {
    const loading = TestBed.inject(LoadingService);
    http.get('http://api.test/items').subscribe();
    expect(loading.isLoading()).toBeTrue();
    backend.expectOne('http://api.test/items').flush([]);
    expect(loading.isLoading()).toBeFalse();
  });

  it('muestra un toast ante un error, salvo en peticiones silenciosas', () => {
    const notifications = TestBed.inject(NotificationService);
    http.get('http://api.test/a').subscribe({ error: () => undefined });
    backend.expectOne('http://api.test/a').flush(null, { status: 500, statusText: 'err' });
    expect(notifications.notifications().map(n => n.message)).toEqual(['errors.server']);

    http.get('http://api.test/b', { context: silent() }).subscribe({ error: () => undefined });
    backend.expectOne('http://api.test/b').flush(null, { status: 500, statusText: 'err' });
    expect(notifications.notifications().length).toBe(1);
  });

  it('un 401 cierra sesión y redirige a login', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);
    login();

    http.get('http://api.test/a').subscribe({ error: () => undefined });
    backend.expectOne('http://api.test/a').flush(null, { status: 401, statusText: 'no' });

    expect(auth.isAuthenticated()).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login'], jasmine.any(Object));
  });

  it('errorMessageKey traduce códigos HTTP', () => {
    expect(errorMessageKey(0)).toBe('errors.network');
    expect(errorMessageKey(403)).toBe('errors.forbidden');
    expect(errorMessageKey(422)).toBe('errors.validation');
    expect(errorMessageKey(503)).toBe('errors.server');
  });
});
