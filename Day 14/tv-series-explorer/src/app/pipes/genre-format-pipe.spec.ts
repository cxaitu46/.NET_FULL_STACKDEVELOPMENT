import { GenreFormatPipe } from './genre-format-pipe';

describe('GenreFormatPipe', () => {
  const pipe = new GenreFormatPipe();

  it('joins genre names with a readable separator', () => {
    expect(pipe.transform(['Action', 'Drama', 'Comedy'])).toBe('Action | Drama | Comedy');
  });

  it('handles a missing or empty genre list', () => {
    expect(pipe.transform(null)).toBe('No genres listed');
    expect(pipe.transform([])).toBe('No genres listed');
  });
});
