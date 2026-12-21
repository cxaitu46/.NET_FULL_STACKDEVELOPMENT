import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Students } from './students';

describe('Students', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Students],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('filters cards for each department query parameter', async () => {
    const harness = await RouterTestingHarness.create();

    for (const department of ['CSE', 'ECE', 'IT']) {
      await harness.navigateByUrl(`/students?department=${department}`, Students);
      expect(harness.routeNativeElement?.querySelectorAll('app-student-card')).toHaveLength(2);
    }
  });
});
