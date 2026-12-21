import { ShowImage } from './show';

export interface Episode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  runtime: number | null;
  airdate: string | null;
  image: ShowImage | null;
  summary: string | null;
}
