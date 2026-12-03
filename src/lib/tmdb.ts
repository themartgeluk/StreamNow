import type { Media, Genre } from "./types";
const BASE="https://api.themoviedb.org/3";
async function tmdb<T>(path:string):Promise<T>{ const key=process.env.TMDB_API_KEY; if(!key) throw new Error("TMDB_API_KEY is not configured"); const res=await fetch(`${BASE}${path}`,{headers:{Authorization:`Bearer ${key}`,accept:"application/json"},next:{revalidate:1800}}); if(!res.ok) throw new Error(`TMDB request failed (${res.status})`); return res.json() as Promise<T>; }
type List={results:Media[];genres?:Genre[]};
export const getTrending=()=>tmdb<List>("/trending/all/week?language=en-US");
export const getPopularMovies=()=>tmdb<List>("/movie/popular?language=en-US");
export const getPopularTV=()=>tmdb<List>("/tv/popular?language=en-US");
export const getMovieGenres=()=>tmdb<{genres:Genre[]}>("/genre/movie/list?language=en-US");
export const searchMedia=(q:string)=>tmdb<List>(`/search/multi?query=${encodeURIComponent(q)}&include_adult=false&language=en-US&page=1`);
export const getDetails=(type:"movie"|"tv",id:string)=>tmdb<Media & {genres:Genre[];runtime?:number;number_of_seasons?:number}>(`/${type}/${id}?language=en-US`);
