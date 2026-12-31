// Voice-over.
//   node voice.mjs samples <voice_id,...>  ElevenLabs: the first lines in each voice -> audio/samples/
//   node voice.mjs eleven <voice_id>       ElevenLabs: every line, then places them
//   node voice.mjs place [--new]           places the takes (audio/takes.json) -> audio/voice.wav
// Without timeline.json (or with --new), placing creates the timeline. Otherwise the voice follows it, sentence by sentence: the pictures do not change.
import fs from 'fs';import {createHash} from 'crypto';import {spawnSync} from 'child_process';import {key} from './keys.mjs';
const [,,mode,arg]=process.argv,S=JSON.parse(fs.readFileSync('script.json','utf8')),SR=48000,strip=s=>s.replace(/\[[^\]]*\]/g,'').replace(/\s/g,''),r2=x=>+x.toFixed(2);
fs.mkdirSync('audio/takes',{recursive:true});fs.mkdirSync('audio/samples',{recursive:true});
for(const l of S.lines)if(l.say&&strip(l.say)!==strip(l.text))throw Error(`line ${l.id}: "say" must say the same words as "text"`);
if(new Set(S.lines.map(l=>l.id)).size!==S.lines.length)throw Error('two lines have the same id');
const eleven=async(voice,text)=>{const f='audio/takes/'+createHash('sha1').update(JSON.stringify([voice,text,S.language])).digest('hex').slice(0,12);
 if(!fs.existsSync(f+'.json')){const r=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`,{method:'POST',headers:{'xi-api-key':key('ELEVENLABS_API_KEY'),'content-type':'application/json'},body:JSON.stringify({text,model_id:'eleven_v4',language_code:S.language,voice_settings:{stability:.45,similarity_boost:.75}})});
  if(!r.ok)throw Error('ElevenLabs '+r.status+' '+(await r.text()).slice(0,300));const j=await r.json();fs.writeFileSync(f+'.mp3',Buffer.from(j.audio_base64,'base64'));fs.writeFileSync(f+'.json',JSON.stringify(j.alignment))}return f};
// blocks of lines: fixing one line only makes (and pays for) its block again
const blocks=L=>{const B=[[]];let n=0;for(const l of L){const k=(l.say||l.text).length+2;if(n+k>2500&&B.at(-1).length){B.push([]);n=0}B.at(-1).push(l);n+=k}return B};
if(mode==='samples'){for(const v of arg.split(',')){const L=[];let n=0;for(const l of S.lines){if(n>350)break;L.push(l);n+=l.text.length}const f=await eleven(v,L.map(l=>l.say||l.text).join('\n\n'));fs.copyFileSync(f+'.mp3',`audio/samples/${v}.mp3`);console.log(`audio/samples/${v}.mp3`)}process.exit()}
if(mode==='eleven'){const out=[];for(const B of blocks(S.lines)){const f=await eleven(arg,B.map(l=>l.say||l.text).join('\n\n')),A=JSON.parse(fs.readFileSync(f+'.json','utf8')),P=[];let tag=0;
  A.characters.forEach((c,i)=>{if(c==='[')tag=1;if(!tag&&/\S/.test(c))P.push([c,A.character_start_times_seconds[i],A.character_end_times_seconds[i]]);if(c===']')tag=0});
  if(P.map(p=>p[0]).join('')!==B.map(l=>strip(l.text)).join(''))throw Error('the alignment differs from the text, block '+B[0].id);
  let k=0;for(const l of B){const words=l.text.match(/\S+/g).map(q=>{const a=P[k][1];k+=q.length;return[q,a,P[k-1][2]]});out.push({id:l.id,file:f+'.mp3',words})}}
 fs.writeFileSync('audio/takes.json',JSON.stringify(out))}
else if(mode!=='place')throw Error('mode: samples, eleven or place');
// --- placing
const PR=Object.fromEntries(JSON.parse(fs.readFileSync('audio/takes.json','utf8')).map(p=>[p.id,p])),cache={},fresh=process.argv.includes('--new')||!fs.existsSync('timeline.json');
const pcm=(a,i)=>{const r=spawnSync('ffmpeg',['-v','error','-y',...a],{input:i,maxBuffer:2**31-1});if(r.status)throw Error(String(r.stderr));return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset,r.stdout.byteOffset+r.stdout.byteLength))};
const sound=f=>cache[f]??=pcm(['-i',f,'-ac','1','-ar',SR,'-f','f32le','-']);
const buf=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
for(const l of S.lines)if(PR[l.id]?.words.map(q=>q[0]).join(' ')!==l.text.match(/\S+/g).join(' '))throw Error(`line ${l.id}: the take does not match the text, make the voice again`);
let TL,seg=[];
if(fresh){let t=.35;const lines=S.lines.map(l=>{const W=PR[l.id].words,a=W[0][1],b=W.at(-1)[2],o={id:l.id,start:r2(t),end:r2(t+b-a),text:l.text,words:W.map(q=>[q[0],r2(t+q[1]-a)])};seg.push({id:l.id,f:PR[l.id].file,t,a,b});t+=b-a+(l.after??.5);return o});TL={total:Math.ceil((t+.6)*30)/30,lines};fs.writeFileSync('timeline.json',JSON.stringify(TL,null,1))}
else{TL=JSON.parse(fs.readFileSync('timeline.json','utf8'));if(TL.lines.map(l=>l.text).join()!==S.lines.map(l=>l.text).join())throw Error('the text changed since the timeline: run again with --new (the shots will follow the new times)');
 for(const l of TL.lines){let c=null;const W=PR[l.id].words;W.forEach((q,i)=>{c??={id:l.id,f:PR[l.id].file,t:l.words[i][1],a:q[1]};if(/[.?!…]$/.test(q[0])||i===W.length-1){c.b=q[2];seg.push(c);c=null}})}}
const out=new Float32Array(Math.round(TL.total*SR));let end=0,late=0,fast=1;
seg.forEach((s,i)=>{const p=seg[i-1],n=seg[i+1],nx=n?.t??TL.total-.2,t=fresh?s.t:Math.max(s.t,end+.08),d=s.b-s.a,q=fresh?1:Math.min(1.18,Math.max(1,d/(nx-.1-t)));
 const pa=Math.max(0,s.a-(p?.f===s.f?Math.min(.04,Math.max(0,s.a-p.b)/2):.04)),pb=s.b+(n?.f===s.f?Math.min(.12,Math.max(.01,(n.a-s.b)/2)):.12);
 let x=sound(s.f).slice(Math.round(pa*SR),Math.round(pb*SR));if(q>1.001)x=pcm(['-f','f32le','-ar',SR,'-ac','1','-i','-','-af','atempo='+q.toFixed(4),'-f','f32le','-'],buf(x));
 const fi=.015*SR,fo=.04*SR,o=Math.round((t-(s.a-pa)/q)*SR);for(let k=0;k<x.length;k++)if(o+k>=0&&o+k<out.length)out[o+k]+=x[k]*Math.min(1,k/fi,(x.length-k)/fo);
 end=t+d/q;late=Math.max(late,t-s.t);fast=Math.max(fast,q)});
pcm(['-f','f32le','-ar',SR,'-ac','1','-i','-','-af','loudnorm=I=-16:TP=-1.5:LRA=7','-ar',SR,'-ac','2','audio/voice.wav'],buf(out));
const words=S.lines.reduce((n,l)=>n+l.text.match(/\S+/g).length,0),gap=TL.lines.slice(1).map((l,i)=>[l.start-TL.lines[i].end,l.id]).sort((a,b)=>b[0]-a[0])[0];
console.log(`audio/voice.wav: ${TL.total.toFixed(1)} s, ${words} words, ${Math.round(words/TL.total*60)} words/min, longest silence ${gap?gap[0].toFixed(2)+' s before '+gap[1]:'-'}`+(fresh?' | timeline.json created':` | max delay ${late.toFixed(2)} s, max speed-up x${fast.toFixed(2)}`));
