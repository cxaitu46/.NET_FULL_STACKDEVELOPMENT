export type MovieStatus = 'Now Showing' | 'Coming Soon' | 'Housefull';

export interface Movie {
  id: number;
  name: string;
  poster: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: string;
  durationMinutes: number;
  ticketPrice: number;
  discountPercentage: number;
  rating: number;
  availableSeats: number;
  totalSeats: number;
  status: MovieStatus;
  showTimings: string[];
}
