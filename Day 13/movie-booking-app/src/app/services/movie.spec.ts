import { TestBed } from '@angular/core/testing';
import { MovieService } from './movie';

describe('MovieService', () => {
  let service: MovieService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MovieService);
  });

  it('provides at least eight movies and their available languages', () => {
    expect(service.movies.length).toBeGreaterThanOrEqual(8);
    expect(service.languages).toContain('English');
    expect(service.languages).toContain('Hindi');
  });

  it('books one seat and marks the movie housefull when the last seat is taken', () => {
    const movie = service.movies.find((item) => item.id === 303)!;

    expect(service.bookSeat(movie.id)).toBe(true);
    expect(movie.availableSeats).toBe(0);
    expect(movie.status).toBe('Housefull');
  });

  it('does not book seats for coming soon or housefull movies', () => {
    const comingSoon = service.movies.find((item) => item.status === 'Coming Soon')!;
    const housefull = service.movies.find((item) => item.status === 'Housefull')!;

    expect(service.bookSeat(comingSoon.id)).toBe(false);
    expect(service.bookSeat(housefull.id)).toBe(false);
    expect(housefull.availableSeats).toBe(0);
  });
});
