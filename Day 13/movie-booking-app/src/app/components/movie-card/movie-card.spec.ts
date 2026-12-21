import { TestBed } from '@angular/core/testing';
import { Movie } from '../../models/movie';
import { MovieCard } from './movie-card';

const movie: Movie = {
  id: 501,
  name: 'Test Adventure',
  poster: 'https://example.com/poster.jpg',
  language: 'English',
  genre: 'science fiction',
  description: 'A story across the stars.',
  releaseDate: '2026-01-15',
  durationMinutes: 120,
  ticketPrice: 300,
  discountPercentage: 20,
  rating: 8.8,
  availableSeats: 2,
  totalSeats: 100,
  status: 'Now Showing',
  showTimings: ['10:00 AM', '6:00 PM'],
};

describe('MovieCard', () => {
  it('renders formatted movie details and requests a booking', async () => {
    await TestBed.configureTestingModule({
      imports: [MovieCard],
    }).compileComponents();

    const fixture = TestBed.createComponent(MovieCard);
    fixture.componentRef.setInput('movie', movie);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const bookingSpy = vi.spyOn(fixture.componentInstance.bookingRequested, 'emit');

    expect(compiled.textContent).toContain('TEST ADVENTURE');
    expect(compiled.textContent).toContain('Science Fiction');
    expect(compiled.textContent).toContain('20%');
    expect(compiled.textContent).toContain('Book Your Tickets');
    expect(compiled.querySelector('.status-badge')?.classList.contains('bg-success')).toBe(true);

    const rating = compiled.querySelector('.rating') as HTMLElement;
    expect(rating.style.color).toBe('rgb(25, 135, 84)');
    fixture.componentRef.setInput('movie', { ...movie, rating: 7 });
    fixture.detectChanges();
    expect(rating.style.color).toBe('rgb(253, 126, 20)');

    compiled.querySelector<HTMLButtonElement>('.btn-danger')?.click();
    expect(bookingSpy).toHaveBeenCalledWith(movie.id);
  });

  it('shows advance booking and hides the booking button for upcoming movies', async () => {
    await TestBed.configureTestingModule({
      imports: [MovieCard],
    }).compileComponents();

    const fixture = TestBed.createComponent(MovieCard);
    fixture.componentRef.setInput('movie', { ...movie, status: 'Coming Soon' });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Advance Booking Not Started');
    expect(compiled.querySelector('.status-badge')?.classList.contains('bg-warning')).toBe(true);
    expect(compiled.querySelector('.btn-danger')).toBeNull();
  });

  it('shows sold-out status without a booking button', async () => {
    await TestBed.configureTestingModule({
      imports: [MovieCard],
    }).compileComponents();

    const fixture = TestBed.createComponent(MovieCard);
    fixture.componentRef.setInput('movie', {
      ...movie,
      availableSeats: 0,
      status: 'Housefull',
    });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Sold Out');
    expect(compiled.querySelector('.status-badge')?.classList.contains('bg-danger')).toBe(true);
    expect(compiled.querySelector('.btn-danger')).toBeNull();
  });
});
