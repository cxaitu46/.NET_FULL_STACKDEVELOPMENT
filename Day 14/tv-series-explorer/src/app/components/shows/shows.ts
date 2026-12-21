import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, inject } from '@angular/core';
import { finalize } from 'rxjs';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show';
import { ShowCard } from '../show-card/show-card';

@Component({
  imports: [CommonModule, FormsModule, ShowCard],
  selector: 'app-shows',
  styleUrl: './shows.css',
  templateUrl: './shows.html',
})
export class Shows {
  private readonly changeDetector = inject(ChangeDetectorRef);

  allShows: Show[] = [];
  shows: Show[] = [];
  searchTerm = '';
  selectedLanguage = 'All';
  selectedGenre = 'All';
  selectedRating = 'All';
  selectedStatus = 'All';
  isLoading = false;
  errorMessage = '';

  constructor(private readonly showService: ShowService) {}

  ngOnInit(): void {
    this.loadShows();
  }

  get languages(): string[] {
    return [...new Set(this.allShows.map((show) => show.language).filter(isString))].sort();
  }

  get genres(): string[] {
    return [
      ...new Set(
        this.allShows.flatMap((show) => show.genres ?? []).filter((genre) => genre.length > 0),
      ),
    ].sort();
  }

  search(): void {
    const query = this.searchTerm.trim();
    if (!query) {
      this.loadShows();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.showService
      .searchShows(query)
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.changeDetector.markForCheck();
        }),
      )
      .subscribe({
        next: (results) => {
          this.allShows = results.map((result) => result.show);
          this.applyFilters();
          this.changeDetector.markForCheck();
        },
        error: (error: unknown) => {
          this.allShows = [];
          this.shows = [];
          this.errorMessage = this.getErrorMessage(error, 'search shows');
          this.changeDetector.markForCheck();
        },
      });
  }

  loadShows(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.showService
      .getAllShows()
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.changeDetector.markForCheck();
        }),
      )
      .subscribe({
        next: (shows) => {
          this.allShows = shows;
          this.applyFilters();
          this.changeDetector.markForCheck();
        },
        error: (error: unknown) => {
          this.allShows = [];
          this.shows = [];
          this.errorMessage = this.getErrorMessage(error, 'load TV shows');
          this.changeDetector.markForCheck();
        },
      });
  }

  applyFilters(): void {
    this.shows = this.allShows.filter((show) => {
      const rating = show.rating?.average;
      return (
        (this.selectedLanguage === 'All' || show.language === this.selectedLanguage) &&
        (this.selectedGenre === 'All' || show.genres?.includes(this.selectedGenre)) &&
        (this.selectedStatus === 'All' || show.status === this.selectedStatus) &&
        (this.selectedRating === 'All' ||
          (rating != null &&
            (this.selectedRating !== '7+' || rating >= 7) &&
            (this.selectedRating !== '8+' || rating >= 8) &&
            (this.selectedRating !== '9+' || rating >= 9)))
      );
    });
  }

  resetFilters(): void {
    this.selectedLanguage = 'All';
    this.selectedGenre = 'All';
    this.selectedRating = 'All';
    this.selectedStatus = 'All';
    this.applyFilters();
  }

  trackShow(_index: number, show: Show): number {
    return show.id;
  }

  private getErrorMessage(error: unknown, action: string): string {
    return error instanceof HttpErrorResponse
      ? `Unable to ${action} from TVmaze (HTTP ${error.status}). Please try again.`
      : `Unable to ${action} from TVmaze. Please try again.`;
  }
}

function isString(value: string | null): value is string {
  return value !== null;
}
