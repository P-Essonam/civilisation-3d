// Renders on this computer.
//   node render.mjs images [t1,t2,...] [--final]   one image per shot (or at the given times) + contact sheet + estimated time
//   node render.mjs test  [--from 12 --to 20]         1280x720  -> out/test.mp4
//   node render.mjs final [--from 12 --to 20]         1920x1080 -> out/final.mp4
// A shot already rendered and unchanged is reused. --from/--to: only renders again the shots that this range touches.
import http from 'http';import fs from 'fs';import path from 'path';import {createHash} from 'crypto';import {spawn,spawnSync} from 'child_process';import {parseArgs} from 'util';import pp from 'puppeteer-core';
const {values:o,positionals:[mode,ts]}=parseArgs({allowPositionals:true,options:{final:{type:'boolean'},from:{type:'string'},to:{type:'string'}}});
if(!['images','test','final'].includes(mode))throw Error('mode: images, test or final');
const HD=mode==='final'||o.final,q=HD?{w:1920,h:1080,ns:12}:{w:1280,h:720,ns:8},FPS=30,root=process.cwd(),md=x=>createHash('sha1').update(x).digest('hex').slice(0,12),rd=f=>fs.readFileSync(f,'utf8');
const mt={'.js':'text/javascript','.html':'text/html','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((r,s)=>{const f=path.join(root,decodeURIComponent(r.url.split('?')[0]));if(!f.startsWith(root)||!mt[path.extname(f)]||!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':mt[path.extname(f)]});fs.createReadStream(f).pipe(s)}).listen(0,'127.0.0.1');await new Promise(r=>srv.on('listening',r));
const b=await pp.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'}),headless:true,protocolTimeout:600000,args:['--ignore-gpu-blocklist',...(process.platform==='win32'?['--use-angle=d3d11']:[])]});
// a new page per shot: the memory of the graphics card is freed after each one
const open=async()=>{const p=await b.newPage();let err;p.on('pageerror',e=>err=e.message);p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))console.log(m.text().slice(0,1500))});await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`);await p.waitForFunction('window.ready',{timeout:60000}).catch(()=>{throw Error('the page does not start: '+(err||'see the errors above'))});return p};
const img=async(p,t)=>{const r=await p.evaluate((t,q)=>frame(t,q),t,q);return Buffer.from(r.d,'base64')};
const ff=(a,i)=>{const r=spawnSync('ffmpeg',['-hide_banner','-y',...a],{input:i,encoding:'utf8',maxBuffer:1e9});if(r.status)throw Error('ffmpeg: '+r.stderr.slice(-600));return r.stderr};
const min=s=>s<90?Math.round(s)+' s':Math.round(s/60)+' min';
try{
 const p0=await open(),gpu=await p0.evaluate(()=>gpu()),P=(await p0.evaluate(()=>plans())).map(s=>({...s,f0:Math.ceil(s.t0*FPS-3e-5),f1:Math.ceil(s.t1*FPS-3e-5)})),TL=JSON.parse(rd('timeline.json')),N=Math.round(TL.total*FPS);await p0.close();
 console.log(gpu);if(/swiftshader|llvmpipe|basic render/i.test(gpu))console.log('WARNING: no graphics card in use, the render will be very slow');
 P.forEach((s,i)=>{const nx=P[i+1]?.f0??N;if(s.f1!==nx||(!i&&s.f0))throw Error(`gap or overlap after the shot "${s.title}" (${s.t0.toFixed(2)}-${s.t1.toFixed(2)} s)`)});
 const d=P.map(s=>s.t1-s.t0);console.log(`${P.length} shots, ${(TL.total/P.length).toFixed(1)} s on average, the longest ${Math.max(...d).toFixed(1)} s ("${P[d.indexOf(Math.max(...d))].title}")`);
 fs.writeFileSync('shots.json',JSON.stringify(P.map(({t0,t1,title})=>({t0,t1,title})),null,1));
 if(mode==='images'){
  fs.mkdirSync('images',{recursive:true});let sec=0;const L=ts?ts.split(',').map(Number):P.map(s=>(s.t0+s.t1)/2),V=[];
  for(const t of L){const s=P.find(s=>t<s.t1)||P.at(-1),p=await open();await img(p,t);const a=Date.now(),j=await img(p,Math.min(t+1/FPS,TL.total-.01));sec+=(Date.now()-a)/1000*(s.f1-s.f0)+4;await p.close();const f=`images/${t.toFixed(2).padStart(7,'0')}.jpg`;fs.writeFileSync(f,j);V.push([j.toString('base64'),`${t.toFixed(1)} s  ${s.title}`]);console.log(f,s.title)}
  const p=await b.newPage();for(let k=0;k<V.length;k+=24){const u=await p.evaluate(async V=>{const c=document.createElement('canvas');c.width=1440;c.height=290*Math.ceil(V.length/3);const x=c.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,c.width,c.height);x.font='15px sans-serif';for(const[i,[d,t]]of V.entries()){const m=new Image;m.src='data:image/jpeg;base64,'+d;await m.decode();const X=i%3*480,Y=Math.floor(i/3)*290;x.drawImage(m,X,Y,478,269);x.fillStyle='#fff';x.fillText(t.slice(0,60),X+6,Y+285)}return c.toDataURL('image/jpeg',.9).slice(23)},V.slice(k,k+24));const f=`images/sheet_${k/24+1}.jpg`;fs.writeFileSync(f,Buffer.from(u,'base64'));console.log('->',f)}
  if(!ts)console.log(`${HD?'Final 1080p':'Test 720p'} render: about ${min(sec)} on this computer`);
 }else{
  const D='render/'+mode,M=D+'/shots.json';fs.mkdirSync(D,{recursive:true});fs.mkdirSync('out',{recursive:true});const old=fs.existsSync(M)?JSON.parse(rd(M)):{},man={},src=rd('shots.js').replace(/\r\n/g,'\n');
  // what every shot depends on: engine, sets, timeline, and shots.js without the body of the shots
  const com=md(['engine.js','sets.js','main.js','index.html','timeline.json'].map(rd).join('')+P.reduce((s,p)=>s.replace(p.code.replace(/\r\n/g,'\n'),()=>''),src)+JSON.stringify(q)),lim=o.from!=null||o.to!=null,from=+(o.from??0),to=+(o.to??1e9);
  const todo=P.filter(s=>{s.k=`${s.f0}-${s.f1}`;s.key=md(com+s.code);const has=old[s.k]&&fs.existsSync(`${D}/${s.k}.mp4`),in_=s.t1>from&&s.t0<to;const keep=has&&(lim?!in_:old[s.k]===s.key);if(keep)man[s.k]=s.key;return!keep});
  const save=()=>fs.writeFileSync(M,JSON.stringify(man));save();const tot=todo.reduce((n,s)=>n+s.f1-s.f0,0);console.log(`${todo.length} shots to render, ${P.length-todo.length} reused`);let done=0;const T0=Date.now();
  for(const s of todo){const p=await open(),tmp=`${D}/current.mp4`,e=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','13','-pix_fmt','yuv420p','-g','30','-bf','0','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',tmp],{stdio:['pipe','inherit','inherit']}),end=new Promise((r,j)=>e.on('close',c=>c?j(Error('ffmpeg '+c)):r()));end.catch(()=>{});
   for(let f=s.f0;f<s.f1;f++){if(!e.stdin.write(await img(p,f/FPS)))await Promise.race([new Promise(r=>e.stdin.once('drain',r)),end]);done++}
   e.stdin.end();await end;await p.close();fs.renameSync(tmp,`${D}/${s.k}.mp4`);man[s.k]=s.key;save();const el=(Date.now()-T0)/1000;console.log(`${s.title} | ${done}/${tot} images, ${min(el/done*(tot-done))} left`)}
  fs.writeFileSync(D+'/list.txt',P.map(s=>`file '${s.k}.mp4'`).join('\n'));const au=['audio/mix.wav','audio/voice.wav'].find(f=>fs.existsSync(f)),out=`out/${mode}.mp4`;
  ff(['-f','concat','-i',D+'/list.txt',...(au?['-i',au,'-map','0:v','-map','1:a','-c:a','aac','-b:a',HD?'256k':'160k']:[]),'-c:v','libx264','-preset',HD?'medium':'veryfast','-crf',HD?'18':'23','-pix_fmt','yuv420p','-t',String(TL.total),'-movflags','+faststart',out]);
  const log=ff(['-i',out,'-vf','blackdetect=d=0.3:pix_th=0.04,freezedetect=n=0.0003:d=0.7',...(au?['-af','ebur128=peak=true']:[]),'-f','null','-']),n=+[...log.matchAll(/frame=\s*(\d+)/g)].at(-1)[1],pb=log.match(/black_start:[\d.]+ black_end:[\d.]+|freeze_start: [\d.]+/g)||[],vol=log.match(/I:\s+-?[\d.]+ LUFS/g)?.at(-1);
  console.log(`${out}: ${n}/${N} images, sound ${au||'MISSING'} ${vol||''}, black or frozen parts: ${pb.join(', ')||'none'}`);if(n!==N)throw Error('wrong number of images');
 }
}finally{await b.close();srv.close()}
