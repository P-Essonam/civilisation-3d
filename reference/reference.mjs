// node reference.mjs                                    telecharge la video de reference dans media/ : video.mp4, texte.txt, planches/ (une image toutes les 2 s)
// node reference.mjs comparer <sortie.jpg> 43=a.jpg 1254=b.jpg   met cote a cote la reference a cette seconde (gauche) et notre image (droite)
import fs from 'fs';import path from 'path';import {spawnSync} from 'child_process';import {fileURLToPath} from 'url';
const URL_REF='https://www.youtube.com/watch?v=S4MAxIC-gE0',M=path.join(path.dirname(fileURLToPath(import.meta.url)),'media'),V=path.join(M,'video.mp4'),P=path.join(M,'planches');
const run=(c,a,o={})=>{const r=spawnSync(c,a,{stdio:['ignore','inherit','inherit'],...o});if(r.error||r.status)throw Error(`${c} a echoue : ${r.error?.message||'code '+r.status}`)},ff=(a,o)=>run('ffmpeg',['-v','error','-y',...a],o);
const A=process.argv.slice(2);
if(A[0]==='comparer'){
  const[,out,...p]=A;if(!out||!p.length)throw Error('usage : node reference.mjs comparer sortie.jpg 43=image.jpg ...');
  if(!fs.existsSync(V))throw Error('lance d abord : node reference.mjs');
  const e=p.flatMap(x=>{const i=x.indexOf('='),t=+x.slice(0,i),f=x.slice(i+1);if(i<1||!(t>=0)||!fs.existsSync(f))throw Error('paire invalide : '+x);return['-ss',String(t),'-i',V,'-i',f]});
  const s='scale=960:540:force_original_aspect_ratio=decrease,pad=960:540:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p',n=p.length;
  const g=p.map((_,i)=>`[${2*i}:v]trim=end_frame=1,${s}[r${i}];[${2*i+1}:v]trim=end_frame=1,${s}[n${i}];[r${i}][n${i}]hstack[l${i}]`).join(';');
  ff([...e,'-filter_complex',g+(n>1?`;${p.map((_,i)=>`[l${i}]`).join('')}vstack=inputs=${n}[o]`:''),'-map',n>1?'[o]':'[l0]','-frames:v','1',out]);
  console.log(out,`: ${n} paires, reference a gauche`);
}else{
  fs.mkdirSync(P,{recursive:true});
  if(!fs.existsSync(V))run('uvx',['--from','yt-dlp[default]','yt-dlp','--js-runtimes','node','-f','bv*[height<=720]+ba/b[height<=720]','--merge-output-format','mp4','--write-auto-subs','--sub-langs','en-orig,en','--sub-format','json3','--no-progress','-o',path.join(M,'video.%(ext)s'),URL_REF]);
  const j=fs.readdirSync(M).find(f=>f.endsWith('.json3'));
  if(j){const L={};for(const e of JSON.parse(fs.readFileSync(path.join(M,j),'utf8')).events)for(const s of e.segs||[]){const t=((e.tStartMs+(s.tOffsetMs||0))/1e4|0)*10;L[t]=(L[t]||'')+s.utf8.replace(/\n/g,' ')}
    fs.writeFileSync(path.join(M,'texte.txt'),Object.entries(L).map(([t,x])=>`[${String(t/60|0).padStart(2,0)}:${String(t%60).padStart(2,0)}] ${x.trim()}`).join('\n'))}
  // une planche = 30 images = 1 minute : planche NN.jpg = minute NN, lecture ligne par ligne, 2 s par image
  if(!fs.readdirSync(P).length)ff(['-i',V,'-vf','fps=1/2:round=up:start_time=0,scale=320:-2,tile=5x6','-start_number','0','-q:v','4',path.join(P,'%02d.jpg')]);
  console.log(`${V}\n${fs.readdirSync(P).length} planches dans ${P} : NN.jpg = minute NN, une image toutes les 2 s, ligne par ligne${j?'\ntexte minute par minute : '+path.join(M,'texte.txt'):'\nsous-titres introuvables'}`);
}
