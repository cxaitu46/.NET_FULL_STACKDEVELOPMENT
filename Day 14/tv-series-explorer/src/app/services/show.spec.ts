import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ShowService } from './show';

describe('ShowService', () => {
  let service: ShowService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ShowService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ShowService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('fetches the first page of shows', () => {
    service.getAllShows().subscribe((shows) => expect(shows).toEqual([]));

    const request = httpMock.expectOne('https://api.tvmaze.com/shows?page=0');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('fetches one show by ID', () => {
    service.getShowById(1).subscribe((show) => expect(show.id).toBe(1));

    const request = httpMock.expectOne('https://api.tvmaze.com/shows/1');
    expect(request.request.method).toBe('GET');
    request.flush({ id: 1 });
  });

  it('searches shows using the requested name', () => {
    service.searchShows('batman').subscribe((results) => expect(results).toEqual([]));

    const request = httpMock.expectOne(
      (candidate) =>
        candidate.url === 'https://api.tvmaze.com/search/shows' &&
        candidate.params.get('q') === 'batman',
    );
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('fetches all episodes for a show', () => {
    service.getEpisodesByShowId(1).subscribe((episodes) => expect(episodes).toEqual([]));

    const request = httpMock.expectOne('https://api.tvmaze.com/shows/1/episodes');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });
});
