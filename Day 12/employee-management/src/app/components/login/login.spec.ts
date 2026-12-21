import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../app.routes';
import { Login } from './login';

describe('Login', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows an error when credentials are invalid', async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(Login);
    fixture.componentInstance.email = 'admin@gmail.com';
    fixture.componentInstance.password = 'wrong';
    fixture.componentInstance.login();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Invalid email or password',
    );
  });

  it('redirects an employee to the employee dashboard after login', async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(Login);
    fixture.componentInstance.email = 'employee@gmail.com';
    fixture.componentInstance.password = 'Employee@123';
    await fixture.componentInstance.login();

    expect(TestBed.inject(Router).url).toBe('/employee/dashboard');
  });

  it('redirects an admin to the admin dashboard after login', async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(Login);
    fixture.componentInstance.email = 'admin@gmail.com';
    fixture.componentInstance.password = 'Admin@123';
    await fixture.componentInstance.login();

    expect(TestBed.inject(Router).url).toBe('/admin/dashboard');
  });
});
