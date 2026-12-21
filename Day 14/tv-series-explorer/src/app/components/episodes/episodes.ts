import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, finalize, map, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChangeDetectorRef, DestroyRef, inject } from '@angular/core';
import { Episode } from '../../models/episode';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { ShowService } from '../../services/show';

@Component({
  imports: [CommonModule, FormsModule, RouterLink, RuntimeFormatPipe, ShortDescriptionPipe],
  selector: 'app-episodes',
  styleUrl: './episodes.css',
  templateUrl: './episodes.html',
})
export class Episodes {
  private readonly route = inject(ActivatedRoute);
  private readonly showService = inject(ShowService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetector = inject(ChangeDetectorRef);

  showId = 0;
  episodes: Episode[] = [];
  selectedSeason: number | 'All' = 'All';
  isLoading = true;
  errorMessage = '';
  readonly fallbackImage = 'https://placehold.co/600x400?text=No+Episode+Image';

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => Number(params.get('id'))),
        switchMap((id) => {
          this.showId = id;
          this.episodes = [];
          if (!Number.isInteger(id) || id < 1) {
            this.isLoading = false;
            this.errorMessage = 'The show ID is invalid.';
            return of([]);
          }

          this.isLoading = true;
          this.errorMessage = '';
          return this.showService.getEpisodesByShowId(id).pipe(
            catchError((error: unknown) => {
              this.errorMessage =
                error instanceof HttpErrorResponse
                  ? `Unable to load episodes from TVmaze (HTTP ${error.status}). Please try again.`
                  : 'Unable to load episodes from TVmaze. Please try again.';
              this.changeDetector.markForCheck();
              return of([]);
            }),
            finalize(() => {
              this.isLoading = false;
              this.changeDetector.markForCheck();
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((episodes) => {
        this.episodes = episodes;
        this.changeDetector.markForCheck();
      });
  }

  get seasons(): number[] {
    return [...new Set(this.episodes.map((episode) => episode.season))].sort((a, b) => a - b);
  }

  get filteredEpisodes(): Episode[] {
    return this.selectedSeason === 'All'
      ? this.episodes
      : this.episodes.filter((episode) => episode.season === this.selectedSeason);
  }

  trackEpisode(_index: number, episode: Episode): number {
    return episode.id;
  }
}
