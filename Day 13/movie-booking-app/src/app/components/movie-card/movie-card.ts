import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';

@Component({
  imports: [CommonModule, MovieHighlight, TrendingMovie],
  selector: 'app-movie-card',
  styleUrl: './movie-card.css',
  templateUrl: './movie-card.html',
})
export class MovieCard {
  @Input({ required: true }) movie!: Movie;
  @Output() bookingRequested = new EventEmitter<number>();
  @Output() inspectionRequested = new EventEmitter<Movie>();

  get ratingColor(): string {
    if (this.movie.rating >= 8) {
      return '#198754';
    }
    return this.movie.rating >= 5 ? '#fd7e14' : '#dc3545';
  }

  get discountedPrice(): number {
    return this.movie.ticketPrice * (1 - this.movie.discountPercentage / 100);
  }
}
