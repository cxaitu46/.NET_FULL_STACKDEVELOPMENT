import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './components/employee-dashboard/employee-dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { Login } from './components/login/login';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { routes } from './app.routes';
import { AuthService } from './services/auth';

describe('role-protected routes', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });
  });

  afterEach(() => localStorage.clear());

  it('redirects unauthenticated visitors to login', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/dashboard', Login);

    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('redirects users with the wrong role to unauthorized', async () => {
    TestBed.inject(AuthService).login('employee@gmail.com', 'Employee@123');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/dashboard', Unauthorized);

    expect(TestBed.inject(Router).url).toBe('/unauthorized');
  });

  it('allows each role to access its own dashboard', async () => {
    const auth = TestBed.inject(AuthService);
    const harness = await RouterTestingHarness.create();

    auth.login('admin@gmail.com', 'Admin@123');
    await harness.navigateByUrl('/admin/dashboard', AdminDashboard);
    expect(TestBed.inject(Router).url).toBe('/admin/dashboard');
    await harness.navigateByUrl('/admin/employees', EmployeeList);
    expect(TestBed.inject(Router).url).toBe('/admin/employees');

    auth.logout();
    auth.login('employee@gmail.com', 'Employee@123');
    await harness.navigateByUrl('/employee/dashboard', EmployeeDashboard);
    expect(TestBed.inject(Router).url).toBe('/employee/dashboard');
  });

  it('prevents access to the employee dashboard after logout', async () => {
    const auth = TestBed.inject(AuthService);
    auth.login('employee@gmail.com', 'Employee@123');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/employee/dashboard', EmployeeDashboard);

    auth.logout();
    await harness.navigateByUrl('/login', Login);
    await harness.navigateByUrl('/employee/dashboard', Login);

    expect(TestBed.inject(Router).url).toBe('/login');
  });
});
