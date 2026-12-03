import type { Provider } from "./types";
// These are adapter slots, not bundled streams. Configure only services and embeds you are authorized to use.
export const providers:Provider[]=[
{id:"storm",name:"Storm",description:"Primary authorized provider adapter",color:"#d5ff3f",enabled:true,supports:["movie","tv"],kind:"custom"},
{id:"kuro",name:"Kuro",description:"Secondary provider adapter",color:"#a78bfa",enabled:true,supports:["movie","tv"],kind:"custom"},
{id:"flux",name:"Flux",description:"Fast playback adapter",color:"#38bdf8",enabled:true,supports:["movie","tv"],kind:"custom"},
{id:"forge",name:"Forge",description:"Alternate source adapter",color:"#fb923c",enabled:true,supports:["movie","tv"],kind:"custom"},
{id:"helix",name:"Helix",description:"Series-focused adapter",color:"#f472b6",enabled:true,supports:["tv"],kind:"custom"},
{id:"ember",name:"Ember",description:"Movie-focused adapter",color:"#fb7185",enabled:true,supports:["movie"],kind:"custom"},
{id:"kite",name:"Kite",description:"Backup adapter",color:"#4ade80",enabled:true,supports:["movie","tv"],kind:"custom"},
{id:"nimbus",name:"Nimbus",description:"Fallback adapter",color:"#93c5fd",enabled:true,supports:["movie","tv"],kind:"custom"}];
