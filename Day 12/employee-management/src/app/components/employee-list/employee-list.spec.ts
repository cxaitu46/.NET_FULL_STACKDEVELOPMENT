import { TestBed } from '@angular/core/testing';
import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  it('renders all employees with optional action buttons', async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeList],
    }).compileComponents();

    const fixture = TestBed.createComponent(EmployeeList);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('tbody tr')).toHaveLength(5);
    expect(compiled.querySelectorAll('button:disabled').length).toBeGreaterThan(0);
  });
});
