import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '@core/auth/auth.service';
import { provideTesting } from '../../../../testing/test-providers';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let fixture: ComponentFixture<LoginComponent>;
  let auth: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['login']);
    auth.login.and.returnValue(of({ id: '1', name: 'A', email: 'a@b.cl', roles: [] }));

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [...provideTesting(), { provide: AuthService, useValue: auth }]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
  });

  function fill(email: string, password: string): void {
    const el = fixture.nativeElement as HTMLElement;
    const emailInput = el.querySelector<HTMLInputElement>('#email')!;
    const passInput = el.querySelector<HTMLInputElement>('#password')!;
    emailInput.value = email;
    emailInput.dispatchEvent(new Event('input'));
    passInput.value = password;
    passInput.dispatchEvent(new Event('input'));
  }

  function submit(): void {
    (fixture.nativeElement as HTMLElement)
      .querySelector('form')!
      .dispatchEvent(new Event('submit'));
    fixture.detectChanges();
  }

  it('no envía si el formulario es inválido y muestra errores', () => {
    fill('no-es-correo', '1');
    submit();
    expect(auth.login).not.toHaveBeenCalled();
    expect((fixture.nativeElement as HTMLElement).querySelector('#email-error')).not.toBeNull();
  });

  it('con datos válidos inicia sesión y navega al dashboard', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigateByUrl').and.resolveTo(true);
    fill('ana@corex.dev', 'secreto');
    submit();
    expect(auth.login).toHaveBeenCalledWith({ email: 'ana@corex.dev', password: 'secreto' });
    expect(navigate).toHaveBeenCalledWith('/dashboard');
  });
});
