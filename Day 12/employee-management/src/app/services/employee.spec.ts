import { TestBed } from '@angular/core/testing';
import { EmployeeService } from './employee';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('provides at least five employees and finds the signed-in employee', () => {
    expect(service.employees.length).toBeGreaterThanOrEqual(5);
    expect(service.getEmployeeByEmail('employee@gmail.com')?.name).toBe('Jordan Lee');
  });

  it('includes tasks across all requested statuses', () => {
    const statuses = service.employees.flatMap((employee) =>
      employee.tasks.map((task) => task.status),
    );

    expect(statuses).toEqual(expect.arrayContaining(['Pending', 'In Progress', 'Completed']));
  });
});
