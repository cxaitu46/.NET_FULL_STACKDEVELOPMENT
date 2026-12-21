import { ShowStatusPipe } from './show-status-pipe';

describe('ShowStatusPipe', () => {
  const pipe = new ShowStatusPipe();

  it('formats known TVmaze statuses', () => {
    expect(pipe.transform('Running')).toBe('Currently Airing');
    expect(pipe.transform('Ended')).toBe('Series Completed');
    expect(pipe.transform('To Be Determined')).toBe('Status Pending');
    expect(pipe.transform('In Development')).toBe('Under Development');
  });

  it('handles missing and unrecognized statuses', () => {
    expect(pipe.transform(null)).toBe('Status unavailable');
    expect(pipe.transform('Unknown')).toBe('Unknown');
  });
});
