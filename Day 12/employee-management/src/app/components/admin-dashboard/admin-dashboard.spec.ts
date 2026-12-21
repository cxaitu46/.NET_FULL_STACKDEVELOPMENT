import { TestBed } from '@angular/core/testing';
import { AdminDashboard } from './admin-dashboard';
import { EmployeeService } from '../../services/employee';

describe('AdminDashboard', () => {
  it('shows the employee count and includes the employee list', async () => {
    await TestBed.configureTestingModule({
      imports: [AdminDashboard],
    }).compileComponents();

    const fixture = TestBed.createComponent(AdminDashboard);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain(
      String(TestBed.inject(EmployeeService).employees.length),
    );
    expect(compiled.querySelectorAll('tbody tr')).toHaveLength(5);
    expect(compiled.textContent).toContain('Add Employee');
    expect(compiled.textContent).toContain('Edit');
    expect(compiled.textContent).toContain('Delete');
  });
});
