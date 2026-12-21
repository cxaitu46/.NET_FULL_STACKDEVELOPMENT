import { RatingStatusPipe } from './rating-status-pipe';

describe('RatingStatusPipe', () => {
  const pipe = new RatingStatusPipe();

  it('maps ratings to their requested categories', () => {
    expect(pipe.transform(9)).toBe('Outstanding');
    expect(pipe.transform(8.5)).toBe('Excellent');
    expect(pipe.transform(7.9)).toBe('Good');
    expect(pipe.transform(5.9)).toBe('Average');
  });

  it('handles missing ratings', () => {
    expect(pipe.transform(null)).toBe('Not Rated');
    expect(pipe.transform(undefined)).toBe('Not Rated');
  });
});
