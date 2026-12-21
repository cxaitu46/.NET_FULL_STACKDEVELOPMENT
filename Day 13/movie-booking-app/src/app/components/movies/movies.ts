import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie, MovieStatus } from '../../models/movie';
import { MovieService } from '../../services/movie';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  imports: [CommonModule, FormsModule, MovieCard],
  selector: 'app-movies',
  styleUrl: './movies.css',
  templateUrl: './movies.html',
})
export class Movies {
  selectedLanguage = 'All';
  selectedStatus: MovieStatus | 'All' = 'All';
  selectedMovie: Movie | null;
  bookingMessage = '';
  readonly statuses: MovieStatus[] = ['Now Showing', 'Coming Soon', 'Housefull'];

  constructor(readonly movieService: MovieService) {
    this.selectedMovie = movieService.movies[0] ?? null;
  }

  get filteredMovies(): Movie[] {
    return this.movieService.movies.filter(
      (movie) =>
        (this.selectedLanguage === 'All' || movie.language === this.selectedLanguage) &&
        (this.selectedStatus === 'All' || movie.status === this.selectedStatus),
    );
  }

  bookMovie(movieId: number): void {
    const movie = this.movieService.movies.find((item) => item.id === movieId);
    if (!movie) {
      this.bookingMessage = 'Unable to find the selected movie.';
      return;
    }

    if (!this.movieService.bookSeat(movieId)) {
      this.bookingMessage = 'Tickets are not available for this movie.';
      return;
    }

    this.selectedMovie = movie;
    this.bookingMessage = `Seat booked for ${movie.name}. ${movie.availableSeats} seats remain.`;
  }

  inspectMovie(movie: Movie): void {
    this.selectedMovie = movie;
  }
}
