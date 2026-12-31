// node sounds.mjs: reads sounds.json and downloads the CC0 sounds from Freesound (free key FREESOUND_API_KEY) into audio/sfx/
//   "wave": ["wave crash", 2, 15]   search, min and max duration -> the 4 best: wave_0.mp3 ... wave_3.mp3
//   "wave": 636552                  chosen Freesound number     -> wave.mp3
import fs from 'fs';import {key} from './keys.mjs';
const Q=JSON.parse(fs.readFileSync('sounds.json','utf8')),K=key('FREESOUND_API_KEY'),F='id,name,duration,avg_rating,num_downloads,username,license,previews',J='audio/sources.json',D='audio/sfx/';fs.mkdirSync(D,{recursive:true});
const src=fs.existsSync(J)?JSON.parse(fs.readFileSync(J,'utf8')):{},api=async(p,q)=>{const r=await fetch(`https://freesound.org/apiv2/${p}?`+new URLSearchParams({...q,fields:F,token:K}));if(!r.ok)throw Error('Freesound HTTP '+r.status);return r.json()};
const take=async(n,s)=>{if(!/publicdomain\/zero/.test(s.license))throw Error(`the sound ${s.id} is not CC0`);const r=await fetch(s.previews['preview-hq-mp3']);if(!r.ok)throw Error('download HTTP '+r.status);fs.writeFileSync(D+n+'.mp3',Buffer.from(await r.arrayBuffer()));const{previews,...x}=s;src[n]=x};
const file=Object.entries(Q).filter(([n,q])=>!(fs.existsSync(D+n+'.mp3')&&src[n]?.id===q||Array.isArray(q)&&JSON.stringify(src[n+'_0']?.q)===JSON.stringify(q)));
let failed=0;await Promise.all([1,2,3,4,5,6].map(async()=>{let e;while(e=file.shift()){const[n,q]=e;try{if(Array.isArray(q)){const l=(await api('search/text/',{query:q[0],filter:`license:"Creative Commons 0" duration:[${q[1]} TO ${q[2]}]`,sort:'score',page_size:'12'})).results.sort((a,b)=>b.num_downloads*b.avg_rating-a.num_downloads*a.avg_rating).slice(0,4);if(!l.length)throw Error('no result, change the words');for(const[i,s]of l.entries())await take(n+'_'+i,s);src[n+'_0'].q=q;console.log(n,l.map(s=>`${s.id} ${s.name.slice(0,36)} (${s.duration.toFixed(0)}s)`).join(' | '))}
  else{const s=await api(`sounds/${q}/`,{});await take(n,s);console.log(n,s.name)}}catch(e){failed++;console.log('FAILED',n,e.message)}
 fs.writeFileSync(J,JSON.stringify(src,null,1));}}));
if(failed)process.exitCode=1;
