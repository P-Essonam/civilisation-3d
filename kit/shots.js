// Les plans du projet : a remplacer par les votres. Chaque plan est shot(debut, fin, fabrique), nomme par titre() juste avant.
// La fabrique construit le decor une fois et rend {W, bloom, ov?, white?, black?, ap?, views?+split?}. W.up2(t, temps depuis le debut, i, n) place tout a l'instant t.
import {T,V,C,N,PI,sin,cos,lerp,clamp,ss,rng,halton,paint,ball,tube,cone,merge,mesh,inst,plastic,hero,crowd,sky,lights,flame,smoke,rain,campfire,torch,lantern,sea,terrain,volcano,TREE,PALM,ROCK,cloudPuffs,boat,FISH,CRAB,bear,nebula,star,planet,NOI,GEN,CAV,CHIEF,GIRL} from './engine.js';
import {cam,cam0,face,MOOD,world,SAND,yB,hB,trees,beach,equipe,genies,paper,titre,shot,E,w,cut,space,diagram,CROWD,stickGeo,xr,hR,water,river,FIRES,hC,camp,fls,cave,snow} from './decors.js';
// Toutes les coupes, tirees de la voix : cut(ligne) = juste avant la ligne, w(ligne, debut du mot, numero) = l'instant du mot
const c={genies:cut('genies'),onze:w('genies','il')-.12,foule:cut('foule'),sauf:w('foule','sauf')-.1};
titre('1. les deux planetes');
shot(0,c.genies,()=>{const W=space([-8.6,0,0],[8.6,0,0]);diagram(0,c.genies,W);W.up2=t=>{W.set(t);cam(W.cam,[[0,0,6,26,0,0,0,40],[c.genies,0,3.4,21,0,0,0,38]],t)};return{W,bloom:.4}});
const feu=()=>{const W=beach('night',{size:8,center:[0,1,-20]}),g=genies(W),f=W.add(campfire(1,3)),sn=W.add(snow()),y0=yB(-20);f.position.set(0,y0,-20);W.act=(t,i,n)=>{W.up(t,i,n);f.set(t,1,i,11);sn.set(t,[0,0,-18]);g.forEach((q,k)=>{const a=k/9*3.8-.33,x=cos(a)*2.9,z=-20-sin(a)*2.5;   // demi-cercle ouvert vers la camera : aucun dos devant le feu
  q.at(x,yB(z),z,face(x,z,0,-20)).pose(t,{sit:1,leg:1.4,arm:[1.1+.05*sin(t*3+k),.25],elb:.6,head:[.1,.12*sin(t*1.1+k),0]})})};return W};
titre('2. dix genies, un feu');
shot(c.genies,c.onze,()=>{const A=c.genies,B=c.onze,W=feu(),y=yB(-20);W.up2=(t,lt,i,n)=>{W.act(t,i,n);cam(W.cam,[[A,3,y+4.2,-10.8,0,y+.7,-20,38],[B,1.6,y+2.9,-12,0,y+.8,-20,36]],t)};return{W,bloom:.36,ov:(d,t)=>d.badge('g','GÉNIES','10',W.cam,V(0,y+3.1,-20.5),t-A-.35)}});
titre('3. onze buches');
shot(c.onze,c.foule,()=>{const A=c.onze,B=c.foule,W=feu(),y=yB(-20),l=[];for(let i=0;i<11;i++){const r=i<5?0:i<9?1:2,k=i-[0,5,9][r];l.push([.55+(k+r*.5)*.3-.6,y+.17+r*.26,-16.2,0,1])}W.add(inst(tube([0,0,-.55],[0,0,.55],.14,'#9a6636',2),l));W.up2=(t,lt,i,n)=>{W.act(t,i,n);cam(W.cam,[[A,1.6,y+1.5,-11.6,.4,y+.55,-17,34],[B,1.2,y+1.2,-12.6,.4,y+.55,-17,32]],t)};return{W,bloom:.36}});
titre('4. dix mille se serrent');
shot(c.foule,c.sauf,()=>{const A=c.foule,B=c.sauf,W=camp('night',{hop:.05,arm:.12}),sn=W.add(snow(2600,[70,26,70],{size:.05}));W.up2=(t,lt,i,n)=>{W.act(t,i,n,50);sn.set(t,[8,0,-12]);cam(W.cam,[[A,17,21,24,6,0,-34,40],[A+2,9.5,8.2,11,3.5,.2,-24,38],[B,7,5.6,6,3,.4,-18,38]],t)};return{W,bloom:.42,ov:(d,t)=>d.badge('c','HOMMES DES CAVERNES','10 000',null,[.5,.16],t-A-.35)}});
titre('5. sauf un');
shot(c.sauf,E,()=>{const A=c.sauf,W=beach('night',{size:5,center:[0,1,-20]}),h=W.add(hero(CAV[4])),sn=W.add(snow(1800,[16,9,16])),y=yB(-20),k=new T.PointLight('#ffb070',9,14,1.6);k.position.set(1.6,y+2.2,-17.4);W.add(k);W.up2=(t,lt,i,n)=>{W.up(t,i,n);sn.set(t,[0,0,-19]);h.at(0,y,-20,.12+.03*sin(t*38)).pose(t,{arm:[.55,.1],elb:1.6,in:1.1,head:[.05,.04*sin(t*41),0],mouth:.5});cam(W.cam,[[A,.5,y+1.75,-15.6,0,y+1.35,-20,30],[E,.3,y+1.65,-16.4,0,y+1.4,-20,28]],t)};return{W,bloom:.25,black:t=>ss(E-.25,E,t)}});
// Date en haut a gauche : ['sun' ou 'moon', texte, age] ou null
export const DATE=t=>t<c.genies?null:['moon','NUIT 1',t-c.genies];
