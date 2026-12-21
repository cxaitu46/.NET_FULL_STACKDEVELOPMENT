import { TestBed } from '@angular/core/testing';
import { AuthService } from '../../services/auth';
import { EmployeeDashboard } from './employee-dashboard';

describe('EmployeeDashboard', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows the employee profile and task statuses', async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeDashboard],
    }).compileComponents();
    TestBed.inject(AuthService).login('employee@gmail.com', 'Employee@123');

    const fixture = TestBed.createComponent(EmployeeDashboard);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Jordan Lee');
    expect(compiled.textContent).toContain('Pending');
    expect(compiled.textContent).toContain('In Progress');
    expect(compiled.textContent).toContain('Completed');
  });
});
