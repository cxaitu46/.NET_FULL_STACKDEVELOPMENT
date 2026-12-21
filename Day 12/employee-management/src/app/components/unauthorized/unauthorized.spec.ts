import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Unauthorized } from './unauthorized';

describe('Unauthorized', () => {
  it('shows the access denied message', async () => {
    await TestBed.configureTestingModule({
      imports: [Unauthorized],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Unauthorized);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Access denied');
  });
});
