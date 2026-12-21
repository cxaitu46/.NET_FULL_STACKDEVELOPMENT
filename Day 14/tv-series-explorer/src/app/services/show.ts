import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Episode } from '../models/episode';
import { Show, ShowSearchResult } from '../models/show';

const TVMAZE_API = 'https://api.tvmaze.com';

@Injectable({ providedIn: 'root' })
export class ShowService {
  constructor(private readonly http: HttpClient) {}

  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${TVMAZE_API}/shows`, {
      params: new HttpParams().set('page', '0'),
    });
  }

  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${TVMAZE_API}/shows/${id}`);
  }

  searchShows(name: string): Observable<ShowSearchResult[]> {
    return this.http.get<ShowSearchResult[]>(`${TVMAZE_API}/search/shows`, {
      params: new HttpParams().set('q', name),
    });
  }

  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(`${TVMAZE_API}/shows/${id}/episodes`);
  }
}
