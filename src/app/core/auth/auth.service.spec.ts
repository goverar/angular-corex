import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { provideTesting } from '../../../testing/test-providers';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: provideTesting() });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('inicia sin sesión', () => {
    expect(service.isAuthenticated()).toBeFalse();
    expect(service.token()).toBeNull();
  });

  it('login guarda token y usuario, y persiste la sesión', () => {
    service.login({ email: 'ana@corex.dev', password: 'secreto' }).subscribe();

    const req = http.expectOne('http://api.test/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush({
      access: 'abc',
      user: { id: '1', name: 'Ana', email: 'ana@corex.dev', roles: ['admin'] }
    });

    expect(service.isAuthenticated()).toBeTrue();
    expect(service.token()).toBe('abc');
    expect(service.hasRole('admin')).toBeTrue();
    expect(service.hasRole('viewer')).toBeFalse();
    expect(localStorage.getItem('corex:session')).toContain('abc');
  });

  it('logout limpia la sesión', () => {
    service.login({ email: 'a@b.cl', password: '123456' }).subscribe();
    http.expectOne('http://api.test/auth/login').flush({
      access: 'abc',
      user: { id: '1', name: 'A', email: 'a@b.cl', roles: [] }
    });

    service.logout();

    expect(service.isAuthenticated()).toBeFalse();
    expect(localStorage.getItem('corex:session')).toBeNull();
  });
});
