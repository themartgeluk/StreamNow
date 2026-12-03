import {MediaCard} from "@/components/MediaCard";
import {getAnime} from "@/lib/tmdb";
export default async function Anime(){
  let items=[];
  try{items=(await getAnime()).results}catch{}
  return <div className="page"><span className="eyebrow">Animation without borders</span><h1 className="page-title">Anime & animation.</h1><p className="page-intro mb-8">A small hand-picked set of anime searches. OMDb does not provide genre-based anime discovery.</p>{items.length?<div className="media-grid">{items.map(x=><MediaCard key={x.imdbID||x.id} item={{...x,media_type:"tv"}}/>)}</div>:<div className="empty-state">Add your OMDb API key to load anime search results.</div>}</div>
}