import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { Show } from '../../models/show';
import { Shows } from './shows';

const sampleShows: Show[] = [
  {
    id: 1,
    name: 'First Show',
    image: null,
    language: 'English',
    genres: ['Drama'],
    rating: { average: 8.2 },
    runtime: 45,
    averageRuntime: 45,
    status: 'Running',
    summary: null,
    premiered: null,
    officialSite: null,
  },
  {
    id: 2,
    name: 'Second Show',
    image: null,
    language: 'Japanese',
    genres: ['Comedy'],
    rating: null,
    runtime: null,
    averageRuntime: null,
    status: 'Ended',
    summary: null,
    premiered: null,
    officialSite: null,
  },
];

describe('Shows', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shows],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  function createLoadedShows() {
    const fixture = TestBed.createComponent(Shows);
    fixture.detectChanges();
    httpMock.expectOne('https://api.tvmaze.com/shows?page=0').flush(sampleShows);
    fixture.detectChanges();
    return fixture;
  }

  it('loads shows and filters the results by language and rating', () => {
    const fixture = createLoadedShows();
    const component = fixture.componentInstance;

    component.selectedLanguage = 'English';
    component.selectedRating = '8+';
    component.applyFilters();

    expect(component.shows.map((show) => show.name)).toEqual(['First Show']);
  });

  it('uses the search endpoint and reports no results', async () => {
    const fixture = createLoadedShows();
    const component = fixture.componentInstance;

    component.searchTerm = 'unknown show';
    component.search();
    httpMock
      .expectOne(
        (request) =>
          request.url === 'https://api.tvmaze.com/search/shows' &&
          request.params.get('q') === 'unknown show',
      )
      .flush([]);

    await fixture.whenStable();
    expect(component.shows).toEqual([]);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No Shows Found');
  });

  it('displays a visible error when the API fails', async () => {
    const fixture = TestBed.createComponent(Shows);
    fixture.detectChanges();
    httpMock
      .expectOne('https://api.tvmaze.com/shows?page=0')
      .flush('Service unavailable', { status: 503, statusText: 'Service Unavailable' });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.componentInstance.errorMessage).toContain('HTTP 503');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Unable to load TV shows');
  });
});
