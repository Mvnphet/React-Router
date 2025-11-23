export interface Movie {
  id: number;
  title: string;
  posterURL: string;
  rating: number;
  description: string;
  trailerURL: string; // Must be an embeddable video link (e.g., YouTube Embed)
  genre: string;
  year: number;
}