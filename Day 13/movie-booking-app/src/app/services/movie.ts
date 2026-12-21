import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';

@Injectable({ providedIn: 'root' })
export class MovieService {
  readonly movies: Movie[] = [
    {
      id: 301,
      name: 'Beyond the Horizon',
      poster: 'https://picsum.photos/seed/movie301/600/900',
      language: 'English',
      genre: 'science fiction',
      description:
        'A young pilot discovers a signal beyond the edge of the solar system and sets out to learn who sent it before a coming storm changes everything.',
      releaseDate: '2026-11-14',
      durationMinutes: 142,
      ticketPrice: 350,
      discountPercentage: 10,
      rating: 8.7,
      availableSeats: 2,
      totalSeats: 120,
      status: 'Now Showing',
      showTimings: ['10:30 AM', '2:15 PM', '7:30 PM'],
    },
    {
      id: 302,
      name: 'The Last Monsoon',
      poster: 'https://picsum.photos/seed/movie302/600/900',
      language: 'Hindi',
      genre: 'drama',
      description:
        'A family returns to its riverside hometown, where an old promise and a changing monsoon bring generations together.',
      releaseDate: '2026-10-02',
      durationMinutes: 128,
      ticketPrice: 280,
      discountPercentage: 0,
      rating: 7.8,
      availableSeats: 47,
      totalSeats: 100,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '4:00 PM', '9:15 PM'],
    },
    {
      id: 303,
      name: 'Midnight Masala',
      poster: 'https://picsum.photos/seed/movie303/600/900',
      language: 'Tamil',
      genre: 'comedy',
      description:
        'One late-night food delivery turns into a citywide chase with a chef, a misplaced recipe, and a very persistent parrot.',
      releaseDate: '2026-09-18',
      durationMinutes: 116,
      ticketPrice: 240,
      discountPercentage: 20,
      rating: 6.4,
      availableSeats: 1,
      totalSeats: 90,
      status: 'Now Showing',
      showTimings: ['12:00 PM', '3:45 PM', '8:00 PM'],
    },
    {
      id: 304,
      name: 'Kingdom of Ash',
      poster: 'https://picsum.photos/seed/movie304/600/900',
      language: 'English',
      genre: 'fantasy',
      description:
        'Two unlikely allies cross a kingdom in ruins to return a lost crown and prevent an ancient power from waking.',
      releaseDate: '2026-08-21',
      durationMinutes: 151,
      ticketPrice: 400,
      discountPercentage: 5,
      rating: 8.2,
      availableSeats: 0,
      totalSeats: 120,
      status: 'Housefull',
      showTimings: ['1:00 PM', '5:30 PM', '10:00 PM'],
    },
    {
      id: 305,
      name: 'Paper Skies',
      poster: 'https://picsum.photos/seed/movie305/600/900',
      language: 'Malayalam',
      genre: 'romance',
      description:
        'A letter writer and an architect find their paths crossing through a series of notes left around a coastal town.',
      releaseDate: '2027-01-22',
      durationMinutes: 109,
      ticketPrice: 260,
      discountPercentage: 15,
      rating: 8.9,
      availableSeats: 75,
      totalSeats: 100,
      status: 'Coming Soon',
      showTimings: ['11:30 AM', '3:00 PM', '7:45 PM'],
    },
    {
      id: 306,
      name: 'Echoes of Kyoto',
      poster: 'https://picsum.photos/seed/movie306/600/900',
      language: 'Japanese',
      genre: 'mystery',
      description:
        'A student archivist uncovers a set of recordings that connect a present-day disappearance to a decades-old secret.',
      releaseDate: '2027-02-05',
      durationMinutes: 134,
      ticketPrice: 320,
      discountPercentage: 0,
      rating: 4.8,
      availableSeats: 64,
      totalSeats: 100,
      status: 'Coming Soon',
      showTimings: ['10:00 AM', '2:30 PM', '6:45 PM'],
    },
    {
      id: 307,
      name: 'Velocity',
      poster: 'https://picsum.photos/seed/movie307/600/900',
      language: 'Hindi',
      genre: 'action',
      description:
        'An engineer enters an underground rally to uncover the truth behind a crash that changed the course of his career.',
      releaseDate: '2026-07-10',
      durationMinutes: 123,
      ticketPrice: 300,
      discountPercentage: 25,
      rating: 8.5,
      availableSeats: 0,
      totalSeats: 110,
      status: 'Housefull',
      showTimings: ['12:30 PM', '5:00 PM', '9:30 PM'],
    },
    {
      id: 308,
      name: 'The Blue Lantern',
      poster: 'https://picsum.photos/seed/movie308/600/900',
      language: 'French',
      genre: 'adventure',
      description:
        'A curious brother and sister follow a blue lantern through the countryside to find a garden hidden from every map.',
      releaseDate: '2027-03-12',
      durationMinutes: 101,
      ticketPrice: 270,
      discountPercentage: 10,
      rating: 7.1,
      availableSeats: 82,
      totalSeats: 100,
      status: 'Coming Soon',
      showTimings: ['10:45 AM', '2:00 PM', '6:30 PM'],
    },
  ];

  get languages(): string[] {
    return [...new Set(this.movies.map((movie) => movie.language))].sort();
  }

  bookSeat(movieId: number): boolean {
    const movie = this.movies.find((item) => item.id === movieId);
    if (!movie || movie.status !== 'Now Showing' || movie.availableSeats <= 0) {
      return false;
    }

    movie.availableSeats -= 1;
    if (movie.availableSeats === 0) {
      movie.status = 'Housefull';
    }
    return true;
  }
}
