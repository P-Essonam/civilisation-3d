// node sounds.mjs : lit sons.json et telecharge les sons CC0 de Freesound (cle gratuite FREESOUND_API_KEY) dans audio/sons/
//   "vague": ["wave crash", 2, 15]   recherche, duree min et max -> les 4 meilleurs : vague_0.mp3 ... vague_3.mp3
//   "vague": 636552                  numero Freesound choisi     -> vague.mp3
import fs from 'fs';import {key} from './keys.mjs';
const Q=JSON.parse(fs.readFileSync('sons.json','utf8')),K=key('FREESOUND_API_KEY'),F='id,name,duration,avg_rating,num_downloads,username,license,previews',J='audio/sources.json',D='audio/sons/';fs.mkdirSync(D,{recursive:true});
const src=fs.existsSync(J)?JSON.parse(fs.readFileSync(J,'utf8')):{},api=async(p,q)=>{const r=await fetch(`https://freesound.org/apiv2/${p}?`+new URLSearchParams({...q,fields:F,token:K}));if(!r.ok)throw Error('Freesound HTTP '+r.status);return r.json()};
const prend=async(n,s)=>{if(!/publicdomain\/zero/.test(s.license))throw Error(`le son ${s.id} n est pas CC0`);const r=await fetch(s.previews['preview-hq-mp3']);if(!r.ok)throw Error('telechargement HTTP '+r.status);fs.writeFileSync(D+n+'.mp3',Buffer.from(await r.arrayBuffer()));const{previews,...x}=s;src[n]=x};
const file=Object.entries(Q).filter(([n,q])=>!(fs.existsSync(D+n+'.mp3')&&src[n]?.id===q||Array.isArray(q)&&JSON.stringify(src[n+'_0']?.q)===JSON.stringify(q)));
let ko=0;await Promise.all([1,2,3,4,5,6].map(async()=>{let e;while(e=file.shift()){const[n,q]=e;try{if(Array.isArray(q)){const l=(await api('search/text/',{query:q[0],filter:`license:"Creative Commons 0" duration:[${q[1]} TO ${q[2]}]`,sort:'score',page_size:'12'})).results.sort((a,b)=>b.num_downloads*b.avg_rating-a.num_downloads*a.avg_rating).slice(0,4);if(!l.length)throw Error('aucun resultat, changer les mots');for(const[i,s]of l.entries())await prend(n+'_'+i,s);src[n+'_0'].q=q;console.log(n,l.map(s=>`${s.id} ${s.name.slice(0,36)} (${s.duration.toFixed(0)}s)`).join(' | '))}
  else{const s=await api(`sounds/${q}/`,{});await prend(n,s);console.log(n,s.name)}}catch(e){ko++;console.log('ECHEC',n,e.message)}
 fs.writeFileSync(J,JSON.stringify(src,null,1));}}));
if(ko)process.exitCode=1;
