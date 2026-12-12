import { TestBed } from '@angular/core/testing';
import { Route, Router, UrlSegment, UrlTree } from '@angular/router';
import { provideTesting } from '../../../testing/test-providers';
import { authGuard, guestGuard, roleGuard } from './auth.guards';
import { AuthService } from './auth.service';

describe('auth guards', () => {
  let auth: jasmine.SpyObj<AuthService>;
  const route: Route = {};
  const segments = [new UrlSegment('dashboard', {})];

  beforeEach(() => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['isAuthenticated', 'hasRole']);
    TestBed.configureTestingModule({
      providers: [...provideTesting(), { provide: AuthService, useValue: auth }]
    });
  });

  const run = <T>(fn: () => T): T => TestBed.runInInjectionContext(fn);
  const serialize = (tree: UrlTree) => TestBed.inject(Router).serializeUrl(tree);

  it('authGuard deja pasar con sesión', () => {
    auth.isAuthenticated.and.returnValue(true);
    expect(run(() => authGuard(route, segments))).toBeTrue();
  });

  it('authGuard redirige a login con returnUrl sin sesión', () => {
    auth.isAuthenticated.and.returnValue(false);
    const result = run(() => authGuard(route, segments)) as UrlTree;
    expect(serialize(result)).toBe('/auth/login?returnUrl=%2Fdashboard');
  });

  it('guestGuard manda al dashboard si ya hay sesión', () => {
    auth.isAuthenticated.and.returnValue(true);
    const result = run(() => guestGuard(route, segments)) as UrlTree;
    expect(serialize(result)).toBe('/dashboard');
  });

  it('roleGuard valida roles', () => {
    auth.hasRole.and.returnValue(true);
    expect(run(() => roleGuard('admin')(route, segments))).toBeTrue();
    auth.hasRole.and.returnValue(false);
    expect(run(() => roleGuard('admin')(route, segments))).toBeInstanceOf(UrlTree);
  });
});
