import { TestBed } from '@angular/core/testing';
import { StudentService } from './student';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('provides six students across the CSE, ECE, and IT departments', () => {
    expect(service.students).toHaveLength(6);
    expect(new Set(service.students.map((student) => student.department))).toEqual(
      new Set(['CSE', 'ECE', 'IT']),
    );
  });

  it('finds students by roll number and returns undefined for unknown IDs', () => {
    expect(service.getStudentById(101)?.name).toBe('Aditi Sharma');
    expect(service.getStudentById(999)).toBeUndefined();
  });
});
