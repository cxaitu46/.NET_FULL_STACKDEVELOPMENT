import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Episodes } from './episodes';

describe('Episodes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('loads episodes by route ID and filters them by season', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/shows/42/episodes', Episodes);

    TestBed.inject(HttpTestingController)
      .expectOne('https://api.tvmaze.com/shows/42/episodes')
      .flush([
        {
          id: 1001,
          name: 'Pilot',
          season: 1,
          number: 1,
          runtime: 45,
          airdate: '2024-02-01',
          image: null,
          summary: '<p>First episode summary.</p>',
        },
        {
          id: 2001,
          name: 'New Season',
          season: 2,
          number: 1,
          runtime: 50,
          airdate: '2025-02-01',
          image: null,
          summary: '<p>Second season summary.</p>',
        },
      ]);
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(harness.routeNativeElement?.querySelectorAll('.episode-card')).toHaveLength(2);
    const seasonFilter = harness.routeNativeElement?.querySelector('select');
    expect(seasonFilter).not.toBeNull();
    (seasonFilter as HTMLSelectElement).selectedIndex = 1;
    seasonFilter?.dispatchEvent(new Event('change'));
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelectorAll('.episode-card')).toHaveLength(1);
    expect(harness.routeNativeElement?.textContent).toContain('Pilot');
  });
});
