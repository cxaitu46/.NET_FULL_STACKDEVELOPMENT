import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  afterEach(() => localStorage.clear());

  it('stores the admin identity after valid credentials', () => {
    const user = service.login('admin@gmail.com', 'Admin@123');

    expect(user?.role).toBe('ADMIN');
    expect(service.currentUser()).toEqual(user);
    expect(JSON.parse(localStorage.getItem('employee-management-user') ?? '{}')).toEqual(user);
  });

  it('rejects invalid credentials without storing a user', () => {
    expect(service.login('admin@gmail.com', 'incorrect')).toBeNull();
    expect(service.currentUser()).toBeNull();
    expect(localStorage.getItem('employee-management-user')).toBeNull();
  });

  it('clears the stored identity on logout', () => {
    service.login('employee@gmail.com', 'Employee@123');

    service.logout();

    expect(service.currentUser()).toBeNull();
    expect(localStorage.getItem('employee-management-user')).toBeNull();
  });
});
