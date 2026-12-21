import { RuntimeFormatPipe } from './runtime-format-pipe';

describe('RuntimeFormatPipe', () => {
  const pipe = new RuntimeFormatPipe();

  it('formats minute values into hours and minutes', () => {
    expect(pipe.transform(45)).toBe('45 mins');
    expect(pipe.transform(90)).toBe('1 hr 30 mins');
    expect(pipe.transform(120)).toBe('2 hrs');
    expect(pipe.transform(150)).toBe('2 hrs 30 mins');
  });

  it('handles missing runtime values', () => {
    expect(pipe.transform(null)).toBe('Not available');
  });
});
