import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StudentCard } from './student-card';

describe('StudentCard', () => {
  it('renders a student profile and details link', async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCard],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(StudentCard);
    fixture.componentRef.setInput('student', {
      id: 101,
      name: 'Aditi Sharma',
      department: 'CSE',
      profileImage: 'https://example.com/student.jpg',
      email: 'aditi@example.edu',
      year: 'Third Year',
    });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('img')?.alt).toBe('Portrait of Aditi Sharma');
    expect(compiled.textContent).toContain('Roll No. 101');
    expect(compiled.querySelector('a')?.textContent).toContain('View Details');
  });
});
