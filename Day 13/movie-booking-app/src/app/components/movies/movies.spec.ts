import { TestBed } from '@angular/core/testing';
import { Movies } from './movies';

describe('Movies', () => {
  it('shows the no-results message when filters have no matches', async () => {
    await TestBed.configureTestingModule({
      imports: [Movies],
    }).compileComponents();

    const fixture = TestBed.createComponent(Movies);
    fixture.componentInstance.selectedLanguage = 'French';
    fixture.componentInstance.selectedStatus = 'Housefull';
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No Movies Found');
  });

  it('books a seat and changes the last-seat movie to housefull', async () => {
    await TestBed.configureTestingModule({
      imports: [Movies],
    }).compileComponents();

    const fixture = TestBed.createComponent(Movies);
    fixture.detectChanges();
    fixture.componentInstance.bookMovie(303);
    fixture.detectChanges();

    expect(fixture.componentInstance.bookingMessage).toContain('Seat booked');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Sold Out');
  });
});
