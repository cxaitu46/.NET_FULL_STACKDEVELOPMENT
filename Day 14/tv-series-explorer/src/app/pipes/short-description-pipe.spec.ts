import { ShortDescriptionPipe } from './short-description-pipe';

describe('ShortDescriptionPipe', () => {
  const pipe = new ShortDescriptionPipe();

  it('removes HTML tags and normalizes whitespace', () => {
    expect(pipe.transform('<p>A <b>great</b> show.</p>')).toBe('A great show.');
  });

  it('truncates descriptions to a requested length', () => {
    expect(pipe.transform('<p>abcdefgh</p>', 5)).toBe('abcde...');
  });

  it('provides a fallback for missing descriptions', () => {
    expect(pipe.transform(null)).toBe('Description unavailable');
  });
});
