import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTesting } from '../../../testing/test-providers';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: provideTesting()
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
  });

  it('se crea', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra el comando vigente para agregar SSR', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('pre')?.textContent).toContain('ng add @angular/ssr');
  });
});
