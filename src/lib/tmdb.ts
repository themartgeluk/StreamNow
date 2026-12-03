import type { Media, Genre } from "./types";

const BASE = "https://www.omdbapi.com/";

type OmdbSearchItem = {
  Title: string; Year: string; imdbID: string;
  Type: "movie" | "series" | "episode"; Poster: string;
};
type OmdbSearchResponse = {
  Search?: OmdbSearchItem[]; totalResults?: string;
  Response: "True" | "False"; Error?: string;
};
type OmdbTitleResponse = OmdbSearchItem & {
  Plot?: string; Genre?: string; imdbRating?: string;
  Released?: string; Runtime?: string; totalSeasons?: string;
};

function toMedia(item: OmdbSearchItem & Partial<OmdbTitleResponse>): Media {
  return {
    id: Number(item.imdbID.replace(/\D/g, "")) || 0,
    imdbID: item.imdbID,
    title: item.Title,
    overview: item.Plot && item.Plot !== "N/A" ? item.Plot : "",
    poster_path: item.Poster && item.Poster !== "N/A" ? item.Poster : null,
    backdrop_path: null,
    vote_average: item.imdbRating && item.imdbRating !== "N/A" ? Number(item.imdbRating) : 0,
    release_date: item.Year?.slice(0, 4) || undefined,
    media_type: item.Type === "series" ? "tv" : "movie",
  };
}

async function omdb<T>(params: Record<string, string>): Promise<T> {
  const key = process.env.OMDB_API_KEY;
  if (!key) throw new Error("OMDB_API_KEY is not configured");
  const url = new URL(BASE);
  url.search = new URLSearchParams({ apikey: key, ...params }).toString();
  const response = await fetch(url, { next: { revalidate: 1800 } });
  if (!response.ok) throw new Error(`OMDb request failed (${response.status})`);
  const data = (await response.json()) as T & { Response?: string; Error?: string };
  if (data.Response === "False") throw new Error(data.Error || "OMDb request failed");
  return data;
}

type List = { results: Media[]; totalResults: number };

export async function searchMedia(query: string, type?: "movie" | "series"): Promise<List> {
  const params: Record<string, string> = { s: query, page: "1" };
  if (type) params.type = type;
  const data = await omdb<OmdbSearchResponse>(params);
  return { results: (data.Search || []).map(toMedia), totalResults: Number(data.totalResults || 0) };
}

export async function getTitleDetails(imdbID: string) {
  const data = await omdb<OmdbTitleResponse>({ i: imdbID, plot: "full" });
  const media = toMedia(data);
  const genres: Genre[] = (data.Genre && data.Genre !== "N/A" ? data.Genre.split(",") : [])
    .map((name) => name.trim()).filter(Boolean).map((name, index) => ({ id: index + 1, name }));
  return { ...media, genres };
}

export async function getDetails(_type: "movie" | "tv", imdbID: string) {
  return getTitleDetails(imdbID);
}

// OMDb does not expose trending/popularity or genre-discovery endpoints.
// These sections are curated title searches, not live popularity rankings.
export async function getTrending(): Promise<List> {
  const searches = await Promise.all([searchMedia("Dune"), searchMedia("Wednesday"), searchMedia("Batman")]);
  return { results: searches.flatMap((x) => x.results).slice(0, 10), totalResults: searches.reduce((n, x) => n + x.totalResults, 0) };
}
export const getPopularMovies = () => searchMedia("Spider-Man", "movie");
export const getPopularTV = () => searchMedia("The Office", "series");
export async function getAnime(): Promise<List> {
  const searches = await Promise.all([
    searchMedia("Naruto", "series"), searchMedia("One Piece", "series"),
    searchMedia("Demon Slayer", "series"), searchMedia("Attack on Titan", "series"),
  ]);
  const results = searches.flatMap((x) => x.results);
  return { results: results.filter((item, index, all) => all.findIndex((other) => other.imdbID === item.imdbID) === index), totalResults: results.length };
}
export const getMovieGenres = async () => ({ genres: [] as Genre[] });
