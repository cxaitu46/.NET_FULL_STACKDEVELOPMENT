import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { ShowDetails } from './show-details';

describe('ShowDetails', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('fetches the show using the route ID and displays its details', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/shows/42', ShowDetails);

    TestBed.inject(HttpTestingController)
      .expectOne('https://api.tvmaze.com/shows/42')
      .flush({
        id: 42,
        name: 'Sample Series',
        image: null,
        language: 'English',
        genres: ['Drama'],
        rating: { average: 8.6 },
        runtime: 90,
        averageRuntime: 90,
        status: 'Running',
        summary: '<p>A test description.</p>',
        premiered: '2024-02-01',
        officialSite: null,
      });
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(harness.routeNativeElement?.textContent).toContain('Sample Series');
    expect(harness.routeNativeElement?.textContent).toContain('A test description.');
    expect(harness.routeNativeElement?.textContent).toContain('View Episodes');
  });
});
