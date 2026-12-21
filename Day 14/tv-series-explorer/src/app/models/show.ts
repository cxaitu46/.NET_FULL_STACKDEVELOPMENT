export interface ShowImage {
  medium: string | null;
  original: string | null;
}

export interface ShowRating {
  average: number | null;
}

export interface Show {
  id: number;
  name: string;
  image: ShowImage | null;
  language: string | null;
  genres: string[] | null;
  rating: ShowRating | null;
  runtime: number | null;
  averageRuntime: number | null;
  status: string | null;
  summary: string | null;
  premiered: string | null;
  officialSite: string | null;
}

export interface ShowSearchResult {
  score: number;
  show: Show;
}
