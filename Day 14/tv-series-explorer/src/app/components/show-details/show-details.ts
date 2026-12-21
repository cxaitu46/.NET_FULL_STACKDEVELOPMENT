import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, finalize, map, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChangeDetectorRef, DestroyRef, inject } from '@angular/core';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';
import { ShowService } from '../../services/show';
import { Show } from '../../models/show';

@Component({
  imports: [
    CommonModule,
    GenreFormatPipe,
    RatingStatusPipe,
    RouterLink,
    RuntimeFormatPipe,
    ShowStatusPipe,
  ],
  selector: 'app-show-details',
  styleUrl: './show-details.css',
  templateUrl: './show-details.html',
})
export class ShowDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly showService = inject(ShowService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetector = inject(ChangeDetectorRef);

  show: Show | null = null;
  isLoading = true;
  errorMessage = '';
  readonly fallbackImage = 'https://placehold.co/800x600?text=No+Image';

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => Number(params.get('id'))),
        switchMap((id) => {
          this.show = null;
          if (!Number.isInteger(id) || id < 1) {
            this.isLoading = false;
            this.errorMessage = 'The show ID is invalid.';
            return of(null);
          }

          this.isLoading = true;
          this.errorMessage = '';
          return this.showService.getShowById(id).pipe(
            catchError((error: unknown) => {
              this.errorMessage = this.getErrorMessage(error);
              this.changeDetector.markForCheck();
              return of(null);
            }),
            finalize(() => {
              this.isLoading = false;
              this.changeDetector.markForCheck();
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((show) => {
        this.show = show;
        this.changeDetector.markForCheck();
      });
  }

  private getErrorMessage(error: unknown): string {
    return error instanceof HttpErrorResponse
      ? `Unable to load show details from TVmaze (HTTP ${error.status}). Please try again.`
      : 'Unable to load show details from TVmaze. Please try again.';
  }
}
