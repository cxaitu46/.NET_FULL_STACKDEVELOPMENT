import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { StudentDetails } from './student-details';

describe('StudentDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentDetails],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('loads student records from their dynamic route parameters', async () => {
    const harness = await RouterTestingHarness.create();

    for (const [id, name, department] of [
      ['101', 'Aditi Sharma', 'CSE'],
      ['102', 'Rohan Verma', 'ECE'],
    ]) {
      await harness.navigateByUrl(`/students/${id}`, StudentDetails);
      expect(harness.routeNativeElement?.textContent).toContain(name);
      expect(harness.routeNativeElement?.textContent).toContain(department);
    }
  });

  it('shows a not-found message for an unknown student ID', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/students/999', StudentDetails);

    expect(harness.routeNativeElement?.textContent).toContain('Student not found');
  });
});
