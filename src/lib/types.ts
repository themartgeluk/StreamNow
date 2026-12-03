export type MediaType = "movie" | "tv";
export interface Media {
  id: number;
  imdbID?: string;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: MediaType;
  genre_ids?: number[];
}
export interface Genre { id: number; name: string; }
export interface Provider { id: string; name: string; description: string; color: string; enabled: boolean; supports: MediaType[]; kind: "official" | "custom"; }
