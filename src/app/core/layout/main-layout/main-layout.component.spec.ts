import { TestBed } from '@angular/core/testing';
import { provideTesting } from '../../../../testing/test-providers';
import { MainLayoutComponent } from './main-layout.component';

describe('MainLayoutComponent', () => {
  function render(): HTMLElement {
    TestBed.configureTestingModule({
      imports: [MainLayoutComponent],
      providers: provideTesting()
    });
    const fixture = TestBed.createComponent(MainLayoutComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  beforeEach(() => localStorage.clear());

  it('sin sesión no muestra el sidebar ni el botón de menú', () => {
    const el = render();
    expect(el.querySelector('app-sidebar')).toBeNull();
    expect(el.querySelector('app-header button[aria-label="layout.toggleMenu"]')).toBeNull();
  });

  it('con sesión muestra el sidebar y el botón de menú', () => {
    localStorage.setItem(
      'corex:session',
      JSON.stringify({ token: 't', user: { id: '1', name: 'Ana', email: 'a@b.c', roles: [] } })
    );
    const el = render();
    expect(el.querySelector('app-sidebar')).not.toBeNull();
    expect(el.querySelector('app-header button[aria-label="layout.toggleMenu"]')).not.toBeNull();
  });
});
