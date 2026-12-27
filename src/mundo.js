'use strict';
/* Mundo: jugadores, enemigos, proyectiles, grupos y reglas de combate. */
let g=null;const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],sgn=v=>v<0?-1:1;
const A0=(len,on,k,o)=>({len,on,k:k.map(([t,q])=>[t,pose({an:1,...q})]),d:1,rch:165,...o});
const G4={fx:26,fs:.45};
const ATK={
 l1:A0(.36,[.09,.19],[[.09,{sx:-34,sy:-116,sa:-165,tr:-10,hr:-6,hx:-6,lx:-26,jaw:2}],[.16,{sx:58,sy:-86,sa:28,tr:14,hr:4,hx:16,lx:-22,rx:42,jaw:24,...G4}],[.24,{sx:44,sy:-52,sa:62,tr:16,hr:2,hx:18,lx:-22,rx:42,jaw:16,...G4}],[.36,{}]],{c:.2}),
 l2:A0(.36,[.07,.18],[[.07,{sx:34,sy:-56,sa:58,tr:14,hx:14,rx:40,jaw:4,...G4}],[.15,{sx:56,sy:-118,sa:-48,tr:-6,hr:-8,hx:22,hy:-8,rx:46,lx:-14,jaw:26,...G4}],[.24,{sx:26,sy:-140,sa:-112,tr:-12,hr:-10,hx:20,hy:-6,rx:46,lx:-14,jaw:18,...G4}],[.36,{}]],{c:.2}),
 l3:A0(.46,[.12,.24],[[.11,{sx:-52,sy:-84,sa:-8,tr:-14,hr:4,hx:-14,hy:6,lx:-34,jaw:2}],[.19,{sx:88,sy:-88,sa:0,tr:18,hr:-10,hx:34,hy:10,lx:-40,rx:66,jaw:32,fx:8,fs:.4}],[.31,{sx:84,sy:-86,sa:3,tr:17,hr:-10,hx:34,hy:10,lx:-40,rx:66,jaw:26,fx:8,fs:.4}],[.46,{}]],{d:1.35,kb:330,rch:205,lunge:300,c:.27,thr:1}),
 h:A0(.66,[.24,.34],[[.13,{sx:-22,sy:-128,sa:-190,tr:-16,hr:-12,hy:10,sq:.5,jaw:2}],[.23,{sx:-10,sy:-150,sa:-196,tr:-20,hr:-14,hy:-34,ly:-26,ry:-30,la:14,ra:14,jaw:30,sq:-.5}],[.32,{sx:60,sy:-52,sa:42,tr:26,hr:4,hx:24,hy:12,lx:-34,rx:56,jaw:36,fx:14,fs:.4,sq:.7}],[.48,{sx:58,sy:-50,sa:43,tr:24,hr:4,hx:24,hy:10,lx:-34,rx:56,jaw:20,fx:14,fs:.4,sq:.1}],[.66,{}]],{d:1.9,vy:-540,kb:150,hv:1,c:.4}),
 h2:A0(.6,[.18,.3],[[.15,{sx:30,sy:-44,sa:70,tr:18,hy:12,sq:.5,jaw:2,...G4}],[.27,{sx:44,sy:-150,sa:-70,tr:-14,hr:-12,hx:20,hy:-26,ry:-16,ly:-10,jaw:34,sq:-.5,...G4}],[.42,{sx:10,sy:-160,sa:-120,tr:-14,hr:-8,hx:16,hy:-10,jaw:22,...G4}],[.6,{}]],{d:2.1,vy:-620,kb:80,hv:1,c:.4}),
 gancho:A0(.52,[.12,.24],[[.1,{sx:20,sy:-40,sa:95,tr:22,hy:16,sq:.7,jaw:2,...G4}],[.22,{sx:46,sy:-156,sa:-84,tr:-12,hr:-16,hx:24,hy:-34,ly:-20,ry:-28,jaw:36,sq:-.6,...G4}],[.36,{sx:18,sy:-160,sa:-124,tr:-10,hx:20,hy:-14,jaw:20,...G4}],[.52,{}]],{d:1.8,vy:-740,kb:40,hv:1,c:.32}),
 sierra:A0(.62,[.08,.5],[[.08,{sx:-30,sy:-70,sa:-180,tr:-6}],[.5,{sx:-30,sy:-70,sa:-900,tr:6,jaw:34,hx:30}],[.62,{}]],{d:.55,multi:.09,kb:60,vy:-120,lunge:380,c:.5,all:1}),
 cabeza:A0(.5,[.14,.24],[[.13,{tr:-24,hr:-26,hx:-12,sx:-44,jaw:2,hy:6}],[.2,{tr:30,hr:26,hx:44,hy:6,sx:-50,sa:-160,jaw:6,rx:60,lx:-30,fx:20,fs:.4}],[.32,{tr:26,hr:20,hx:42,hy:8,sx:-50,sa:-160,rx:60,lx:-30,fx:20,fs:.4}],[.5,{}]],{d:1.5,st:'stn',kb:220,rch:120,hv:1,c:.34,nt:1}),
 run:A0(.5,[.05,.24],[[.05,{sx:-40,sy:-90,sa:-170,tr:16,hx:10}],[.16,{sx:80,sy:-84,sa:14,tr:24,hx:36,hy:8,lx:-46,rx:64,jaw:36,fx:10,fs:.4}],[.32,{sx:70,sy:-60,sa:40,tr:22,hx:34,hy:10,lx:-44,rx:64,jaw:28,fx:10,fs:.4}],[.5,{}]],{d:1.6,kb:460,vy:-260,lunge:520,rch:185,hv:1,c:.36}),
 air:A0(.32,[.06,.18],[[.06,{sx:-24,sy:-130,sa:-175,tr:-14,lx:-20,ly:-20,rx:22,ry:-26,jaw:4}],[.17,{sx:56,sy:-66,sa:62,tr:20,hr:6,lx:-32,ly:-10,la:24,rx:30,ry:-20,jaw:30,fx:20,fs:.4}],[.32,{lx:-20,ly:-10,rx:24,ry:-14}]],{d:1,vy:-230,c:.17,air:1}),
 airH:A0(.5,[.12,.4],[[.12,{sx:-10,sy:-150,sa:-200,tr:-18,ly:-24,ry:-28,jaw:20}],[.2,{sx:50,sy:-50,sa:70,tr:30,ly:-20,ry:-14,jaw:36,fx:14,fs:.4}],[.5,{sx:50,sy:-50,sa:70,tr:26,ly:-14,ry:-10,jaw:30,fx:14,fs:.4}]],{d:1.8,vy:420,kb:160,hv:1,air:1,c:.4,down:1}),
 spin:A0(.42,[.02,.38],[[.42,{sx:40,sy:-80,sa:10,ly:-26,ry:-26,jaw:30}]],{d:.7,multi:.14,vy:-300,air:1,rot:720,c:.3,all:1}),
 infus:A0(.7,[.26,.36],[[.2,{sx:-10,sy:-160,sa:-150,tr:-18,hr:-14,hy:-20,ly:-10,ry:-16,jaw:34}],[.32,{sx:64,sy:-50,sa:40,tr:28,hx:28,hy:12,lx:-34,rx:58,jaw:38,fx:14,fs:.4,sq:.7}],[.5,{sx:60,sy:-50,sa:42,tr:24,hx:26,hy:10,lx:-34,rx:58,jaw:26,fx:14,fs:.4}],[.7,{}]],{d:2.4,vy:-680,kb:260,hv:1,el:1,c:.45,rch:200}),
 taladro:A0(1,[.12,.86],[[.12,{sx:-30,sy:-80,sa:0,tr:10}],[.2,{sx:92,sy:-84,sa:0,tr:40,hx:30,hy:6,lx:-60,ly:-14,rx:-30,ry:-10,jaw:38,fx:10,fs:.3}],[.86,{sx:92,sy:-84,sa:0,tr:40,hx:30,hy:6,lx:-60,ly:-14,rx:-30,ry:-10,jaw:38,fx:10,fs:.3}],[1,{}]],{d:.75,multi:.07,kb:120,vy:-90,lunge:560,hv:1,el:1,c:.95,rch:215,keep:1,thr:1}),
 cast:A0(.42,[9,9],[[.12,{fx:20,fy:-60,sx:-50,tr:-10,hr:-6,jaw:4}],[.2,{fx:84,fy:-96,fs:.9,tr:12,hx:8,jaw:36,sx:-54,sa:-150}],[.42,{}]],{c:.3}),
 area:A0(.75,[9,9],[[.16,{hy:14,sq:.6,sx:-30,sy:-60,fx:40,fy:-60}],[.3,{sx:-20,sy:-150,sa:-90,fx:40,fy:-150,hy:-16,ly:-6,ry:-6,hr:-20,jaw:40,sq:-.4}],[.6,{sx:-20,sy:-150,sa:-90,fx:40,fy:-150,hy:-10,hr:-20,jaw:36}],[.75,{}]],{c:.7}),
 arco:A0(.34,[9,9],[[.12,{sx:-20,sy:-86,sa:0,fx:70,fy:-88,fs:.3,tr:-4}],[.2,{sx:-34,sy:-86,sa:0,fx:72,fy:-88,fs:.3,tr:-6,jaw:10}],[.34,{}]],{c:.22}),
};
function poseAt(a,t){let pt=0,pp=a.from;for(const[u,q]of a.def.k){if(t<=u){const f=(t-pt)/(u-pt);return mix(pp,q,f*f*(3-2*f))}pt=u;pp=q}return mix(pp,pp,1)}
/* ---------- progreso ---------- */
const need=l=>Math.round(40*Math.pow(l,1.55));
function stats(cd,hid){const w=WEAPONS[cd.w]||WEAPONS.delgada,pt=PETS[cd.pet]||{fx:{}},s={};for(const k of['F','M','D','A'])s[k]=Math.max(0,cd.at[k]+w[k]+(pt.fx[k]||0));
  s.w=w;s.fx=pt.fx;s.dmg=5+s.F*1.3+cd.lv*.5;s.hp=Math.round(90+cd.lv*6+s.D*12);s.mp=40+s.M*6;s.rg=3+s.M*.55;s.sp=285*(1+s.A*.014);s.mg=7+s.M*1.9+cd.lv*.5;s.bow=4+s.A*1.4+cd.lv*.4;s.res=1-Math.min(.4,s.D*.011);return s}
/* ---------- jugador ---------- */
function mkPlayer(i,hid,x){const H=HERO[hid],cd=charData(hid),s=stats(cd,hid),L=H.look;
  const p={pl:1,i,hid,H,cd,s,el:EL[H.el],look:{...L,weap:s.w.look,scarf:L.cloth&&L.hat=='helm'?L.cloth:null,shield:L.shield||null},x,z:80+i*18,y:0,vx:0,vy:0,vz:0,f:1,hp:s.hp,mp:s.mp,st:'free',t:0,p:pose({}),atk:null,seq:'',buf:null,ph:0,idle:0,land:0,inv:0,pad:pads[i],q:[],tl:0,plu:0,trail:[],item:'arco',big:0,combo:0,ct:0,sc:(L.scale||1)*.92,magUsed:0,dj:0,runT:0,xpG:0,goldG:0,bl:0,pet:cd.pet?{id:cd.pet,x:x-60,z:90,y:0,t:0,cd:2}:null};
  return p}
const gx=(k,...a)=>Snd.play(k,...a);
function setHurt(p,st,t){p.st=st;p.t=t;p.atk=null;p.seq='';p.buf=null}
function hurtP(p,d,o={}){
  if(p.st=='dead'||p.inv>0||g.over)return false;const sx=o.x===undefined?p.x+p.f:o.x,face=sgn(sx-p.x)==p.f||Math.abs(sx-p.x)<14;
  if(p.block&&face&&!o.unb){gx('block');fxSpark(p.x+p.f*50,p.z,p.y-90,'#fff',6);p.vx=-p.f*(o.kb||120)*.6;p.bt=.2;if(o.st=='gaze')return false;d*=.04;p.hp=Math.max(1,p.hp-d);return false}
  if(o.st=='gaze'){if(!face)return false;o={...o,st:'pet'}}
  d=Math.max(1,Math.round(d*p.s.res*(p.big>0?.5:1)*g.dm*rnd(.9,1.1)));p.hp-=d;gx('hurt');fxNum(p.x,p.z,p.y-190,d,'#ff6a5a');fxSpark(p.x,p.z,p.y-80,'#ffb0a0',5);g.shake=Math.max(g.shake,5);p.combo=0;p.grab=null;
  const kf=sgn(p.x-sx);
  if(p.hp<=0){p.hp=0;p.st='dead';p.vy=-420;p.y-=1;p.vx=kf*240;p.atk=null;p.rev=0;gx('die');fxText(p.x,p.z,p.y-210,pick(['¡CHUTA!','¡ME CAIGO!','¡NOOO!']),'#ff6a5a');return true}
  if((o.st=='frz'&&p.y==0&&!p.s.fx.warm)||o.st=='pet'){setHurt(p,o.st,o.st=='pet'?1.8:1.5);p.vx=0;gx('ice');return true}
  if(p.big>0||(p.atk&&p.atk.def.keep))return true;
  if(o.vy||p.y<0){setHurt(p,'fly',9);p.vy=o.vy||-300;p.y=Math.min(p.y,-1);p.vx=kf*(o.kb||220)}
  else{setHurt(p,o.st=='stn'?'stn':'hurt',o.st=='stn'?.9:.3);p.vx=kf*(o.kb||160)}
  if(o.st=='psn'){p.dot=4;p.dotD=Math.max(1,d*.12)}if(o.st=='brn'){p.dot=2.5;p.dotD=Math.max(1,d*.16)}
  return true}
const MOVES={L:'l1',LL:'l2',LLL:'l3',H:'h',HH:'h2',LH:'gancho',LHL:'sierra',LLH:'cabeza',LLLH:'infus',LLLHH:'taladro'};
function atkStart(p,n,seq){const def=ATK[n];p.atk={n,def,t:0,from:p.p,hs:new Map(),fired:0};p.trail=[];p.idle=0;p.seq=seq||'';g.noAtk=false;gx(def.hv?'swing2':'swing')}
function resolveMove(p,seq){const lv=p.cd.lv;let n=MOVES[seq];
  if(!n)return null;if((n=='gancho'||n=='sierra')&&lv<8)n=n=='sierra'?null:'h';if(n=='cabeza'&&lv<16)n='h';if(n=='infus'){if(p.mp<14)n='h';else p.mp-=14}if(n=='taladro'){if(lv<50||p.mp<25)n='h2';else p.mp-=25}return n}
function useItem(p){const k=p.item,it=p.cd.it;
  if(k=='arco'){if(p.y<0||p.atk)return;atkStart(p,'arco');p.atk.shot='arco';return}
  if(!(it[k]>0)){gx('no');fxText(p.x,p.z,p.y-200,'¡No queda!','#fff');return}
  if(k=='pocion'){it[k]--;p.hp=p.s.hp;p.dot=0;gx('item');fxText(p.x,p.z,p.y-210,'¡Mote con huesillo!','#ffd27a')}
  if(k=='completo'){it[k]--;p.big=14;gx('item');fxText(p.x,p.z,p.y-220,'¡COMPLETO!','#8fe04a')}
  if(k=='bomba'){it[k]--;throwBomb(p,p.x+p.f*50,p.z,p.y-110,p.f*330,p.s.mg*2.6+p.s.dmg*2)}}
function throwBomb(src,x,z,y,vx,d,own='p'){g.shots.push({k:'bomba',own,src,x,z,y,vx,vz:0,vy:-330,gr:1100,r:26,d:0,life:4,land(s){boom(src,s.x,s.z,150,d,own)}})}
function boom(src,x,z,r,d,own='p',o={}){gx('boom');g.shake=Math.max(g.shake,12);fxRing(x,z,r,'#ffb84a');for(let i=0;i<12;i++)g.fx.push({k:'puff',x:x+rnd(-r*.5,r*.5),z,y:-rnd(80),vx:rnd(-90,90),vy:-rnd(40,170),l:.6+rnd(.4),m:1,r:rnd(18,40),c:pick(['#ffb84a','#ff7a2a','#5d5a66','#fff0c0'])});
  if(own=='p')for(const e of g.foes)if(Math.abs(e.x-x)<r+e.w0&&Math.abs(e.z-z)<r*.5)hurtF(e,d,{src,kb:260,vy:-520,x,mag:o.mag,fire:1,...o});
  if(own=='f'||o.all)for(const p of g.ps)if(Math.abs(p.x-x)<r&&Math.abs(p.z-z)<r*.45&&p.y>-120)hurtP(p,d,{x,kb:240,vy:-380,...o});
  for(const q of g.props)if(q.k=='roca'&&own=='p'&&Math.abs(q.x-x)<r+50&&Math.abs(q.z-z)<150)breakProp(q)}
function magic(p,k){const C0={area:22,proj:10,jump:8}[k];if(p.mp<C0){gx('no');fxText(p.x,p.z,p.y-205,'Falta magia','#9ad0ff');return}
  if(k=='jump'){if(p.atk&&!p.atk.def.air)return;p.mp-=C0;p.atk=null;p.vy=-880*(p.s.fx.jump?1.12:1);p.y=Math.min(p.y,-1);p.dj=0;g.usedMag=1;gx('magic');fxRing(p.x,p.z,120,p.el.c[0]);
    for(let i=0;i<12;i++)g.fx.push({k:'puff',x:p.x+rnd(-50,50),z:p.z,y:p.y-rnd(30),vx:rnd(-200,200),vy:-rnd(20,120),l:.5,m:.5,r:rnd(10,24),c:p.el.c[i%2]});for(const e of g.foes)if(Math.abs(e.x-p.x)<130+e.w0&&Math.abs(e.z-p.z)<60&&e.y>-140)hurtF(e,p.s.mg*1.1,{src:p,mag:1,st:p.el.s,vy:-420,kb:120});return}
  if(p.y<0&&k=='area')return;p.mp-=C0;g.usedMag=1;atkStart(p,k=='area'?'area':'cast');p.atk.shot=k}
function castArea(p){const e=p.el,x0=p.x,z=p.z,f=p.f,D=p.s.mg;gx(e.s=='frz'?'ice':e.s=='stn'?'zap':e.s=='brn'?'fire':'magic');
  if(e.area=='nube')g.eff.push({z:z+2,t:0,life:1.1,tk:0,upd(o,dt){o.x=p.x;o.tk-=dt;if(o.tk<=0){o.tk=.24;for(const q of g.foes)if(Math.abs(q.x-p.x)<205+q.w0&&Math.abs(q.z-p.z)<74&&q.y>-200)hurtF(q,D*.62,{src:p,mag:1,st:e.s,kb:60,vy:-170})}},draw(X,o){for(let i=0;i<14;i++){const a=i*2.4+o.t*3,r=(40+i*11)*Math.min(1,o.t*5);X.globalAlpha=.72*Math.min(1,(o.life-o.t)*3);X.fillStyle=e.c[i%2];X.beginPath();X.arc(p.x+Math.cos(a)*r,p.z-70+Math.sin(a)*r*.5,30+Math.sin(o.t*9+i)*7,0,7);X.fill();X.lineWidth=3;X.strokeStyle=INK;X.globalAlpha*=.4;X.stroke()}X.globalAlpha=1}});
  else if(e.area=='rayos'){let T=g.foes.filter(q=>Math.abs(q.x-p.x)<520&&Math.abs(q.z-p.z)<95&&!q.hid).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x)).slice(0,6);for(let i=0;i<6;i++){const q=T[i%Math.max(1,T.length)];g.later(i*.09,()=>{const x=q&&q.hp>0?q.x:x0+f*(110+i*80),zz=q&&q.hp>0?q.z:z;fxBolt(x,zz,e.c[0]);gx('zap');for(const r of g.foes)if(Math.abs(r.x-x)<56+r.w0&&Math.abs(r.z-zz)<44)hurtF(r,D*.85,{src:p,mag:1,st:e.s,vy:-240,kb:50})})}}
  else for(let i=0;i<6;i++)g.later(i*.07,()=>{const x=x0+f*(95+i*68);if(e.area=='puas')g.eff.push({z:z+1,t:0,life:.5,upd(){},draw(X,o){const h=130*Math.sin(Math.min(1,o.t/.5)*PI);X.save();X.translate(x,z);for(const[dx,k]of[[-20,.75],[18,.8],[0,1]]){const q=e.s=='brn'?sm([[dx-18,4],[dx-14,-h*k*.5],[dx,-h*k,1],[dx+15,-h*k*.45],[dx+18,4]]):poly([dx-15,4],[dx-3,-h*k],[dx+16,4]);X.fillStyle=e.c[k==1?0:1];X.fill(q);line(X,q,4,INK)}X.restore()}});
      else for(let j=0;j<3;j++){const xx=x+rnd(-30,30);g.shots.push({k:'flecha',own:'p',src:p,x:xx-f*60,z:z+rnd(-24,24),y:-430-rnd(90),vx:f*150,vz:0,vy:850,gr:0,r:26,d:D*.3,life:1.2,mag:1,kb:40,fall:1})}
      if(e.area=='puas'){for(const q of g.foes)if(Math.abs(q.x-x)<44+q.w0&&Math.abs(q.z-z)<50&&q.y>-150)hurtF(q,D*1.35,{src:p,mag:1,st:e.s,vy:-460,kb:70})}})}
function castProj(p){const e=p.el;gx(e.s=='frz'?'ice':e.s=='stn'?'zap':'magic');if(e.bomb)return throwBomb(p,p.x+p.f*60,p.z,p.y-110,p.f*420,p.s.mg*2);
  g.shots.push({k:'bola',c:e.c,own:'p',src:p,x:p.x+p.f*80,z:p.z,y:p.y-92,vx:p.f*640,vz:0,vy:0,gr:0,r:28,d:p.s.mg*1.35,life:1.3,mag:1,st:e.s,kb:180})}
function stepPlayer(p,dt){
  const P0=p.pad,q=P0.q;p.idleT=time;p.inv=Math.max(0,p.inv-dt);p.ct-=dt;if(p.ct<=0)p.combo=0;p.bt=Math.max(0,(p.bt||0)-dt);
  p.mp=Math.min(p.s.mp,p.mp+p.s.rg*dt);if(p.big>0)p.big-=dt;p.bl=time%3.4<.1?1:0;if(p.s.fx.regen&&p.hp>0&&p.st!='dead')p.hp=Math.min(p.s.hp,p.hp+p.s.fx.regen*dt*(1+p.cd.lv*.03));
  if(p.dot>0){const a=Math.floor(p.dot*2);p.dot-=dt;if(Math.floor(p.dot*2)!=a&&p.hp>1){p.hp=Math.max(1,p.hp-p.dotD*g.dm*.2-1);g.fx.push({k:'puff',x:p.x+rnd(-20,20),z:p.z,y:p.y-100,vx:0,vy:-60,l:.4,m:.4,r:9,c:'#8fe04a'})}}
  const free=p.st=='free';let mx=P0.x,my=P0.y;if(g.cut)mx=my=0;
  p.block=free&&P0.S&&p.y==0&&!p.atk&&!P0.M;
  // magia: mantener y sumar otro botón; un toque corto lanza el proyectil
  if(P0.M){p.mT=(p.mT||0)+dt}else if(p.mT){if(p.mT<.3&&!p.magUsed&&free&&!p.atk)magic(p,'proj');p.mT=0;p.magUsed=0}
  while(q.length){const k=q.shift();if(g.cut)continue;
    if(k=='N'){const ks=['arco',...['pocion','bomba','completo'].filter(n=>p.cd.it[n]>0)];p.item=ks[(ks.indexOf(p.item)+1)%ks.length];gx('ui');continue}
    if(k=='I'&&free){useItem(p);continue}
    if(P0.M&&(k=='L'||k=='H'||k=='J')&&free){p.magUsed=1;if(k=='J')magic(p,'jump');else if(!p.atk||p.atk.t>=p.atk.def.c)magic(p,k=='L'?'area':'proj');continue}
    if(!free){if(k=='J'&&p.st=='down'&&p.t<.45){p.st='free';p.inv=.9;p.vy=-430;p.y=-1;gx('jump')}continue}
    if(p.grab)continue;
    if(k=='J'){if(p.y==0&&!P0.S&&(!p.atk||p.atk.t>=p.atk.def.c)){p.atk=null;p.seq='';p.vy=-770*(p.s.fx.jump?1.18:1);p.y=-1;p.dj=1;gx('jump');fxDust(p.x,p.z,5,170)}
      else if(p.y<0&&p.dj&&p.cd.lv>=2&&(!p.atk||p.atk.t>=p.atk.def.c)){p.dj=0;p.vy=Math.min(p.vy,-470);atkStart(p,'spin')}continue}
    if(k=='L'||k=='H'){if(p.block)continue;
      if(p.atk){p.buf=k;continue}
      if(p.y<0)atkStart(p,k=='L'?'air':'airH');
      else if(p.runT>.35&&p.cd.lv>=4&&Math.abs(p.vx)>p.s.sp*.8)atkStart(p,'run');
      else{const n=resolveMove(p,k);atkStart(p,n,k)}}}
  if(p.atk){const a=p.atk,D0=a.def,sp=1+p.s.A*.008,on=a.t>=D0.on[0]&&a.t<=D0.on[1];
    for(let k=0;k<8;k++){a.t+=dt*sp/8;const u=poseAt(a,Math.min(a.t,D0.len));if(a.t>D0.on[0]&&a.t<D0.on[1]&&!D0.nt&&!D0.rot){const e=u.sa*D,x=u.hx+u.sx,y=u.sy+u.hy;p.trail.push({x0:x+Math.cos(e)*84,y0:y+Math.sin(e)*84,x1:x+Math.cos(e)*162,y1:y+Math.sin(e)*162,t:time+dt*k/8})}}
    p.p=poseAt(a,Math.min(a.t,D0.len));if(D0.rot)p.p.rot=D0.rot*Math.min(1,a.t/D0.len);
    if(D0.lunge&&on)p.vx=p.f*D0.lunge;
    if(a.t>=D0.on[0]&&a.t<=D0.on[1]+dt)hitArc(p,a);
    if(a.shot&&!a.fired&&a.t>.17){a.fired=1;if(a.shot=='area')castArea(p);else if(a.shot=='proj')castProj(p);else{gx('bow');g.shots.push({k:'flecha',own:'p',src:p,x:p.x+p.f*70,z:p.z,y:p.y-88,vx:p.f*900,vz:0,vy:0,gr:0,r:20,d:p.s.bow,life:1.1,kb:80})}}
    if(D0.down&&p.y<0)p.vy=Math.max(p.vy,900);
    if(p.buf&&a.t>=D0.c&&p.atk===a){const b=p.buf;p.buf=null;if(p.y<0){if(!D0.down)atkStart(p,b=='L'?'air':'airH')}else{if(Math.abs(P0.x)>.4)p.f=sgn(P0.x);const s=p.seq+b,n=resolveMove(p,s);if(n)atkStart(p,n,s);else atkStart(p,b=='L'?'l1':'h',b)}}
    if(p.atk===a&&a.t>=D0.len){p.atk=null;p.seq='';p.buf=null}}
  if(p.st!='free'){p.t-=dt;if(p.st=='fly'){if(p.y>=0&&p.vy>=0){p.st='down';p.t=.8;gx('land');fxDust(p.x,p.z,8,220)}}else if(p.st!='dead'&&p.t<=0){if(p.st=='down')p.inv=.8;p.st='free'}
    p.vx=lerp(p.vx,0,1-Math.exp(-dt*(p.y<0?1:7)));p.vz=0;
    if(p.st=='dead'&&g.ps.length>1)for(const o of g.ps)if(o!==p&&o.st=='free'&&Math.abs(o.x-p.x)<70&&Math.abs(o.z-p.z)<40&&o.pad.L){p.rev+=dt;if(p.rev>1.3){p.st='free';p.hp=p.s.hp*.4;p.inv=2;p.rev=0;gx('lvl');award('medico')}}
  }else{const slow=p.atk&&p.y==0?0:p.block?.22:p.grab?0:1,s=p.s.sp*(g.S.wat&&!p.s.fx.swim?.74:g.S.wat?1.15:1);p.vx=lerp(p.vx,mx*s*slow,1-Math.exp(-dt*(p.y<0?5:12)));p.vz=lerp(p.vz,my*s*.55*slow,1-Math.exp(-dt*12));if(Math.abs(mx)>.15&&!p.atk&&!p.block)p.f=sgn(mx);p.runT=Math.abs(mx)>.75&&!p.block?p.runT+dt:0}
  p.x+=p.vx*dt;p.z+=p.vz*dt;const zr=g.zr;p.z=clamp(p.z,zr[0],zr[1]);p.x=clamp(p.x,g.cam+46,g.cam+(g.maxX||W)-46);
  if(p.y<0||p.vy<0){p.vy+=2100*dt;p.y+=p.vy*dt;if(p.y>=0){p.y=0;p.vy=0;if(p.st=='free'){p.land=.13;gx('land');fxDust(p.x,p.z,6,200);if(p.atk&&p.atk.def.down){g.shake=9;fxDust(p.x+p.f*70,p.z,10,360);fxRing(p.x+p.f*50,p.z,100,'#fff')}if(p.atk&&p.atk.def.air){p.atk=null;p.buf=null}}}}
  posePlayer(p,dt);if(p.pet)stepPet(p,dt)}
function posePlayer(p,dt){
  const v=Math.hypot(p.vx,p.vz),auto=g.auto=='run'&&p.y==0&&p.st=='free',sp=auto?330:v;p.land=Math.max(0,p.land-dt);
  if(!p.atk){let q;const b=Math.sin(time*2.8+p.i);
    if(p.st=='dead'||p.st=='down')q=pose({rot:p.y<0?-60:-88,jaw:30,an:0,sx:-60,sy:-90,sa:-170,fx:50,fy:-110,lx:-12,rx:30,ry:-14,hy:0,hel:p.st=='dead'?1:0,blink:1});
    else if(p.st=='fly')q=pose({rot:-50+p.vy*.02,jaw:34,an:0,sx:-60,sy:-120,sa:-150,fx:60,fy:-120,lx:-26,ly:-16,rx:34,ry:-24});
    else if(p.st=='hurt'||p.st=='stn')q=pose({tr:-20,hr:-16+(p.st=='stn'?Math.sin(time*14)*10:0),jaw:30,an:0,sx:-54,sy:-90,sa:-150,fx:56,fy:-96,hx:-8,lx:-24,rx:30});
    else if(p.st=='frz'||p.st=='pet')q=p.p;
    else if(p.y<0)q=p.vy<0?pose({sx:-46,sy:-104,sa:-150,fx:46,fy:-92,tr:6,hr:-12,lx:-24,ly:-8,la:30,rx:26,ry:-24,ra:-6,jaw:18,sq:-.45}):pose({sx:-48,sy:-122,sa:-120,fx:56,fy:-104,tr:-4,hr:6,lx:-16,ly:-6,la:-8,rx:28,ry:-14,ra:-12,jaw:28,an:0,sq:-.25});
    else if(p.block)q=pose({sx:-52,sy:-60,sa:-160,fx:p.bt>0?40:52,fy:-86,fs:1,tr:p.bt>0?-6:8,hr:10,hy:10,lx:-32,rx:34,jaw:2,hx:-8});
    else if(sp>40){p.ph+=sp*dt*.042;const w=p.ph,A=Math.min(1,sp/220);q=pose({tr:12*A,hr:-6*A+Math.sin(w*2)*2,hy:-Math.abs(Math.sin(w))*9*A+2,lx:-4+Math.cos(w)*36*A,ly:-Math.max(0,-Math.sin(w))*24*A,la:Math.max(0,-Math.sin(w))*24,rx:6-Math.cos(w)*36*A,ry:-Math.max(0,Math.sin(w))*24*A,ra:Math.max(0,Math.sin(w))*24,sx:-46-Math.cos(w)*16,sy:-62-Math.sin(w*2)*4,sa:-152+Math.cos(w)*8,fx:46+Math.cos(w)*9,fy:-72,jaw:9});p.idle=0}
    else{p.idle+=dt;const u=p.idle%7;let hel=0,hr=b*1.5;if(p.idle>4&&u>4&&p.look.hat=='helm'){const v=u-4;hel=v<.12?v/.12:v<1.7?1:Math.max(0,1-(v-1.7)/.12);if(v>.6&&v<1.7)hr=Math.sin(v*24)*9}
      q=pose({hy:b*1.5,sy:-62+b*2.5,sa:-122+b*2,fy:-70+b*2,hr,jaw:hel?18:4+b*1.5,hel,an:hel?0:1})}
    if(p.land>0){q.sq=.75;q.hy+=8}if(P0win(p))q=pose({sx:-10,sy:-160+b*6,sa:-90,fx:50,fy:-120,jaw:34,hy:-Math.abs(Math.sin(time*7))*16,an:.2});
    p.p=mix(p.p,q,1-Math.exp(-dt*(sp>40&&p.y==0?26:20)))}
  const r=p.vx*p.f/33+p.vy/90;p.tl=lerp(p.tl,-r*1.1,1-Math.exp(-dt*7));p.plu=lerp(p.plu,r,1-Math.exp(-dt*8));p.trail=p.trail.filter(s=>time-s.t<.13)}
const P0win=p=>g.won&&p.st=='free'&&p.y==0;
function hitArc(p,a){const D0=a.def,bg=p.big>0?1.6:1,s=p.s;
  for(const e of g.foes){if(e.hp<=0||e.hid)continue;const dx=(e.x-p.x)*p.f,last=a.hs.get(e);if(last!==undefined&&(!D0.multi||a.t-last<D0.multi))continue;
    if((D0.all?Math.abs(dx)<150*bg+e.w0:dx>-36-e.w0*.6&&dx<D0.rch*bg+e.w0)&&Math.abs(e.z-p.z)<(e.boss?58:38)*bg&&e.y+e.h>-10+p.y-40&&e.y-e.h0*0<p.y+40&&e.y>p.y-200*bg-(e.boss?120:0)){a.hs.set(e,a.t);
      const crit=Math.random()<.05+s.A*.002,d=s.dmg*D0.d*(p.big>0?2:1)*(crit?1.7:1);
      if(hurtF(e,d,{src:p,kb:(D0.kb||90)*(s.fx.knock?1.5:1),vy:D0.vy?D0.vy:(e.y<0?-250:0),st:D0.st||(D0.el?p.el.s:null)||(s.w.st&&Math.random()<.14?s.w.st:null),x:p.x,mag:D0.el,hv:D0.hv,big:p.big>0,crit})){p.combo++;p.ct=2.2;if(p.combo>=50)award('combo');if(D0.el)fxRing(e.x,e.z,90,p.el.c[0]);g.stop=Math.max(g.stop,D0.hv?.055:.025);if(p.y<0&&!D0.down&&p.vy>-60)p.vy=-150}}}
  for(const q of g.props){if(q.broken||!q.hit)continue;const dx=(q.x-p.x)*p.f,l=a.hs.get(q);if(l!==undefined)continue;if(dx>-50&&dx<190&&p.y>-120&&(q.z<50||Math.abs(q.z-p.z)<60)){a.hs.set(q,a.t);hitProp(q,p,D0)}}
  for(const q of g.shots)if(q.own=='f'&&q.refl&&(q.x-p.x)*p.f>-20&&(q.x-p.x)*p.f<180&&Math.abs(q.z-p.z)<70){q.own='p';q.src=p;q.vx=p.f*620;q.vy=-60;q.d=q.d*2;q.back=1;gx('block')}}
function gainXP(p,v){v*=p.s.fx.xp||1;p.xpG+=v;const cd=p.cd;cd.xp+=v;while(cd.lv<99&&cd.xp>=need(cd.lv)){cd.xp-=need(cd.lv);cd.lv++;cd.pts+=cd.lv<=20?2:1;const o=p.s.hp;p.s=stats(cd,p.hid);p.hp=Math.min(p.s.hp,p.hp+p.s.hp-o+p.s.hp*.25);gx('lvl');fxText(p.x,p.z,p.y-230,'¡NIVEL '+cd.lv+'!','#ffe95a',1.6);fxRing(p.x,p.z,130,'#ffe95a');const un={2:'Giro aéreo: salta otra vez en el aire',4:'Ataque corriendo: corre y golpea',8:'Gancho: Golpe, Fuerte · Sierra: Golpe, Fuerte, Golpe',16:'Cabezazo: Golpe, Golpe, Fuerte',50:'Taladro: Golpe ×3, Fuerte ×2'}[cd.lv];if(un)toast('Nuevo ataque',un);if(cd.lv>=99)award('nivel99')}}
/* ---------- mascotas ---------- */
function stepPet(p,dt){const q=p.pet,F=p.s.fx,tx=p.x-p.f*72,tz=p.z+14;q.t+=dt;const d=Math.hypot(tx-q.x,tz-q.z);if(!q.go){q.x=lerp(q.x,tx,1-Math.exp(-dt*4));q.z=lerp(q.z,tz,1-Math.exp(-dt*4));q.y=-Math.abs(Math.sin(q.t*(d>30?12:4)))*(d>30?16:5);if(Math.abs(tx-q.x)>6)q.f=sgn(tx-q.x)}
  if(F.magnet||1)for(const k of g.pick){const dd=Math.hypot(k.x-q.x,k.z-q.z);if(F.magnet&&dd<420&&k.y>-30){k.x+=(q.x-k.x)/dd*520*dt;k.z+=(q.z-k.z)/dd*520*dt;if(dd<26)takePick(k,p)}}
  if(F.bite||F.boom){q.cd-=dt;if(q.go){const e=q.go;if(e.hp<=0||e.hid){q.go=null}else{const dx=e.x-q.x,dz=e.z-q.z,l=Math.hypot(dx,dz)||1;q.x+=dx/l*560*dt;q.z+=dz/l*560*dt;q.y=lerp(q.y,e.y-60,.2);q.f=sgn(dx);if(l<30){if(F.boom)boom(p,q.x,q.z,95,p.s.dmg*1.6);else{hurtF(e,p.s.dmg*.5+F.bite,{src:p,kb:120,vy:e.y<0?-250:-120,pet:1});fxText(q.x,q.z,-120,'¡ÑAC!','#fff')}q.go=null;q.cd=F.boom?5:2.6}}}
    else if(q.cd<=0){q.go=g.foes.filter(e=>!e.hid&&!e.inv&&Math.abs(e.x-p.x)<360).sort((a,b)=>a.hp-b.hp)[0]||null;if(!q.go)q.cd=.5}}}
/* ---------- enemigos ---------- */
function mkFoe(type,x,z,o={}){const T=FOES[type],i=g.S.i,m=(22+i*9)*(g.ins?10:1)*(g.S.hpk||1),look=LOOKS[T.look||type];
  const e={type,T,n:T.n,look,x,z,y:0,vx:0,vy:0,vz:0,f:x>g.cam+W/2?-1:1,hp:Math.max(2,m*T.hp),dmg:(5+i*1.1)*T.dm,sp:T.sp*(1+i*.004),w:T.w,ai:T.ai,sc:T.s,w0:26*T.s,h:150*T.s,h0:0,st:'walk',t:0,cd:rnd(.5,1.6),ph:rnd(6),sd:rnd()<.5?-1:1,ox:rnd(-20,20),oz:rnd(-16,16),poi:0,ice:0,psn:0,brn:0,...o};
  e.max=e.hp;if(e.ai=='fly'){e.y=-90;e.fly=1}g.foes.push(e);return e}
function hurtF(e,d,o={}){
  if(e.hp<=0||e.hid)return false;
  if(e.inv||(e.only=='mag'&&!o.mag)||(e.only=='fis'&&o.mag)||(e.only=='big'&&!o.big)){if(time-(e.ct||0)>.25){e.ct=time;gx('block');fxText(e.x,e.z,e.y-e.h-20,e.only=='mag'?'¡Solo magia!':e.only=='fis'?'¡Solo golpes!':e.only=='big'?'¡Come un completo!':'¡CLANC!','#fff',.7);if((e.only=='mag'||e.only=='fis')&&o.src&&o.src.pl&&!o.pet)hurtP(o.src,e.dmg*.5,{x:e.x,vy:-260,unb:1})}return false}
  const sx=o.x!==undefined?o.x:o.src?o.src.x:e.x,front=sgn(sx-e.x)==e.f;
  if(e.T&&e.T.blk&&front&&e.st=='walk'&&!o.mag&&!o.hv&&Math.random()<e.T.blk){e.st='blk';e.t=.35;gx('block');fxSpark(e.x+e.f*40,e.z,e.y-90,'#fff',6);return false}
  if(e.st=='blk'&&front&&!o.hv&&!o.mag){gx('block');return false}
  if(e.boss&&!e.cnt)d/=(1+(g.ins?.01:.045)*((o.src&&o.src.pl?o.src:g.ps[0]).cd.lv))*(g.ins?1:e.cz||1); // coraza de jefe: la vida del informe rinde lo mismo a cualquier nivel
  d=Math.max(1,d*rnd(.92,1.08));if(e.frz>0)d*=1.15;const real=Math.min(d,e.hp);e.hp-=d;e.fl=.1;const p=o.src&&o.src.pl?o.src:null;
  gx(o.hv||o.vy<-500?'hit2':'hit');fxNum(e.x+rnd(-14,14),e.z,e.y-e.h-10,Math.round(d),o.crit?'#ffe95a':'#fff',o.crit?1.4:1);fxSpark(e.x-sgn(e.x-sx)*18,e.z,e.y-e.h*.55,o.mag&&p?p.el.c[0]:'#fff3b0',o.hv?9:5);
  if(o.hv&&Math.random()<.22)fxText(e.x,e.z,e.y-e.h-40,pick(['¡PAF!','¡PUM!','¡TOMA!','¡CATAPLÚN!','¡ZAS!','¡CHARCHAZO!']),'#ffe95a');
  if(p){gainXP(p,real/(g.ins?3:1));g.last=e;g.lastT=2.5}if(o.auto)g.selfHit=1;
  const st=o.st;if(st&&!e.boss){if(st=='frz'&&Math.random()<.5&&!e.fly)e.frz=2.2;if(st=='stn')e.stn=1.1;if(st=='psn'){e.psn=4;e.psd=d*.14}if(st=='brn'){e.brn=2.4;e.psd=d*.2}}else if(st&&(st=='psn'||st=='brn')){e.psn=3;e.psd=Math.min(d*.1,e.max*.003)}
  e.psrc=p;
  if(e.hp<=0){die(e,o,sx);return true}
  if(e.boss){e.poi+=d;if(e.poi>e.max*.09&&e.stag&&!e.arm){e.poi=0;e.stagT=.55;e.vx=sgn(e.x-sx)*180;fxText(e.x,e.z,e.y-e.h-30,'¡AY!','#fff')}return true}
  if(e.w==2){e.poi+=d;if(e.poi<e.max*.2&&!(o.vy<-500&&Math.random()<.35))return true;e.poi=0}
  const k=e.w==1?.75:e.w==2?.5:1;
  if(o.vy&&(e.w==0||o.hv||e.y<0)){e.st='air';e.vy=o.vy*(o.vy<0?k:1)*(e.y<-20&&o.vy<0?.72:1);e.vx=sgn(e.x-sx)*(o.kb||80)*k;if(e.y==0)e.y=-1;e.jug=(e.jug||0)+1;e.fly=0}
  else{e.st='hurt';e.t=.34;e.vx=sgn(e.x-sx)*(o.kb||90)*k}
  return true}
function die(e,o={},sx=e.x){if(e.dead)return;e.hp=0;if(e.boss){e.dead=1;bossDead(e);return}
  e.st='dying';e.t=.9;e.vy=-430;e.y=Math.min(e.y,-1);e.vx=sgn(e.x-sx)*(260+rnd(140));e.frz=0;e.fly=0;fxDust(e.x,e.z,4,160);
  const p=o.src&&o.src.pl?o.src:g.ps[0],F=p.s.fx,n=1+(e.T.coin||0)+(e.w>1?3:0)+(rnd()<.4?1:0);for(let i=0;i<n;i++)drop(e.x,e.z,'oro',1+(g.S.i/7|0)+(rnd()<.12?5:0));
  const lk=F.luck?2:1;if(rnd()<.075*lk||(F.food&&rnd()<.12))drop(e.x,e.z,pick(['sopaipilla','empanada','fruta']));if(rnd()<.012*lk)drop(e.x,e.z,'pocion');if(rnd()<.014*lk)drop(e.x,e.z,'bomba');if(F.treasure&&rnd()<.12)drop(e.x,e.z,'oro',10+g.S.i)}
function drop(x,z,k,v){g.pick.push({k,v,x,z:clamp(z+rnd(-10,14),40,150),y:-60,vy:-rnd(200,430),vx:rnd(-120,120),t:0})}
function takePick(k,p){if(k.got)return;k.got=1;const it=p.cd.it,H=p.s.fx.heal||1;if(k.k=='oro'){gx('coin');p.cd.oro+=k.v;p.goldG+=k.v;g.goldFx=.3}
  else if(['sopaipilla','empanada','fruta'].includes(k.k)){const h=Math.round(p.s.hp*({sopaipilla:.18,empanada:.35,fruta:.12}[k.k])*H);p.hp=Math.min(p.s.hp,p.hp+h);gx('item');fxNum(p.x,p.z,p.y-200,'+'+h,'#8fe04a',1.3);fxText(p.x,p.z,p.y-230,{sopaipilla:'¡Sopaipilla!',empanada:'¡Empanada de pino!',fruta:'¡Fruta!'}[k.k],'#ffd27a')}
  else if(ITEMS[k.k]){if((it[k.k]||0)<ITEMS[k.k].max)it[k.k]=(it[k.k]||0)+1;gx('item');fxText(p.x,p.z,p.y-215,ITEMS[k.k].n,'#fff')}
  else if(k.k=='arma'){const w=WEAPONS[k.v],nw=!save.weaps[k.v];save.weaps[k.v]=1;gx('lvl');toast(nw?'¡Arma nueva!':'Arma repetida',w.n+(w.lv>p.cd.lv?' (nivel '+w.lv+')':''));}
  else if(k.k=='mascota'){save.pets[k.v]=1;gx('lvl');toast('¡Mascota nueva!',PETS[k.v].n+': '+PETS[k.v].d);if(!p.cd.pet){p.cd.pet=k.v;p.pet={id:k.v,x:p.x,z:p.z,y:0,t:0,cd:2};p.s=stats(p.cd,p.hid)}if(Object.keys(PETS).every(n=>save.pets[n]))award('mascotas')}}
const near=(e)=>{let b=null,bd=1e9;for(const p of g.ps)if(p.st!='dead'){const d=Math.abs(p.x-e.x)+Math.abs(p.z-e.z)*1.5;if(d<bd){bd=d;b=p}}return b||g.ps[0]};
function foeShot(e,k,o={}){const c={flecha:{vx:520,r:16},abeja:{vx:230,r:20,home:1,life:3},llave:{vx:430,vy:-260,gr:760,r:20},estrella:{vx:640,r:14},rayoalien:{vx:430,r:18},nieve:{vx:460,vy:-150,gr:480,r:20,st:'frz'},zzz:{vx:240,r:26,st:'stn',life:3}}[k];gx(k=='flecha'?'bow':'swing');g.shots.push({k,own:'f',src:e,x:e.x+e.f*50*e.sc,z:e.z,y:e.y-88*e.sc,vz:0,vy:0,gr:0,d:e.dmg*.85,life:2.2,...c,vx:e.f*c.vx,...o})}
function stepFoe(e,dt){
  e.fl=Math.max(0,(e.fl||0)-dt);if(e.psn>0||e.brn>0){const q=Math.floor((e.psn+e.brn)*2.5);e.psn=Math.max(0,e.psn-dt);e.brn=Math.max(0,e.brn-dt);if(Math.floor((e.psn+e.brn)*2.5)!=q){e.hp-=e.psd;if(e.psrc)gainXP(e.psrc,Math.min(e.psd,Math.max(0,e.hp)));fxNum(e.x,e.z,e.y-e.h,Math.max(1,Math.round(e.psd)),e.brn>0?'#ff9a3a':'#8fe04a',.8);if(e.hp<=0){die(e,{src:e.psrc});if(e.boss)return}}}
  if(e.boss)return stepBoss(e,dt);
  if(e.frz>0){e.frz-=dt;if(e.y<0){e.vy+=1900*dt;e.y=Math.min(0,e.y+e.vy*dt)}return}
  if(e.stn>0&&e.st!='air'&&e.st!='down'&&e.st!='dying'){e.stn-=dt;e.st='hurt';e.t=.1;e.vx*=.9;return}
  const p=near(e),dx=p.x-e.x,dz=p.z-e.z,ad=Math.abs(dx),S0=e.sc;e.t-=dt;let tx=0,tz=0;
  switch(e.st){
   case'walk':{e.cd-=dt;if(p.st=='dead'){e.vx=lerp(e.vx,0,.1);e.vz=0;e.taunt=1;break}e.taunt=0;if(ad>12)e.f=sgn(dx);
    const rng=e.ai=='ranged'||(e.T.mixed&&e.mx),R=rng?300:e.ai=='beefy'?118:92*S0+34,inz=Math.abs(dz)<16;
    const gx0=p.x-sgn(dx||1)*(rng?R+e.ox*3:R*.82)+e.ox,far=e.cd>.35&&!rng;tx=(far?p.x-sgn(dx||1)*(R+70+Math.abs(e.ox)*3):gx0)-e.x;tz=(far?dz+e.oz*2.6*e.sd:dz)+(rng?0:0);
    if(e.ai=='fly'){tz=dz;tx=p.x-sgn(dx||1)*130-e.x;e.y=lerp(e.y,-86+Math.sin(time*5+e.ph)*14,.1)}
    tx=clamp(e.x+tx,g.cam+55,g.cam+W-55)-e.x;const vis=e.x>g.cam+20&&e.x<g.cam+W-20;
    if(vis&&e.cd<=0&&g.att<g.maxAtt&&p.y>-160&&!p.grab){if(rng&&ad<520&&ad>110&&Math.abs(dz)<20){e.st='wind';e.t=.45;e.sh=1;g.att++}
      else if(e.ai=='fly'&&ad<210&&Math.abs(dz)<26){e.st='wind';e.t=.35;g.att++}
      else if(!rng&&ad<R+16&&inz){e.st='wind';e.t=(e.ai=='beefy'?.62:.38)*(g.ins?.75:1);e.sh=0;e.gr=e.ai=='beefy'&&Math.random()<.5;g.att++}
      else if(rng&&ad<=110){e.st='wind';e.t=.4;e.sh=0;g.att++}}
    const l=Math.hypot(tx,tz)||1,s=l<8?0:Math.min(1,l/40)*e.sp*(e.ai=='fly'?1.2:1);e.vx=lerp(e.vx,tx/l*s,1-Math.exp(-dt*7));e.vz=lerp(e.vz,tz/l*s*.7,1-Math.exp(-dt*7));e.ph+=Math.hypot(e.vx,e.vz)*dt*.05/S0;break}
   case'wind':e.vx*=.8;e.vz*=.8;if(e.t<=0){if(e.sh){foeShot(e,e.T.shot);e.st='rec';e.t=.5}else{e.st='str';e.t=.18;e.hs=0;gx('swing');e.vx=e.f*(e.ai=='fly'?460:e.ai=='beefy'?120:190);if(e.ai=='fly')e.vy=0}}break;
   case'str':{if(e.ai=='fly')e.y=lerp(e.y,p.y-40,.2);const R=(e.ai=='beefy'?150:118*S0+44);if(!e.hs&&(p.x-e.x)*e.f>-24&&(p.x-e.x)*e.f<R&&Math.abs(dz)<34&&p.y>-130*S0-20+Math.min(0,e.y)){e.hs=1;
      if(e.gr&&p.st=='free'&&p.inv<=0&&p.y==0){p.grab=e;e.st='grab';e.t=1.1;setHurt(p,'free',0);fxText(p.x,p.z,-230,'¡Te agarró! Mueve la palanca','#fff',1);break}
      hurtP(p,e.dmg,{x:e.x,kb:e.ai=='beefy'?380:190,vy:e.ai=='beefy'?-420:0,st:e.T.st&&Math.random()<.3?e.T.st:null})}
     if(e.t<=0){e.st='rec';e.t=.3}break}
   case'grab':{const q=p.grab===e?p:g.ps.find(k=>k.grab===e);e.vx=0;if(!q){e.st='rec';e.t=.6;break}q.x=e.x+e.f*62;q.z=e.z;q.vx=0;q.wig=(q.wig||0)+Math.abs(q.pad.x-(q.lpx||0));q.lpx=q.pad.x;if(q.wig>6){q.grab=null;q.wig=0;e.st='hurt';e.t=.8;break}if(e.t<=0){q.grab=null;q.wig=0;hurtP(q,e.dmg*1.5,{x:e.x,vy:-520,kb:420,unb:1});e.st='rec';e.t=.7}break}
   case'rec':e.vx*=.88;if(e.t<=0){e.st='walk';e.cd=rnd(.9,2.4)*(g.ins?.6:1);e.mx=rnd()<.5}break;
   case'blk':e.vx*=.9;if(e.t<=0){e.st='walk';e.cd=.1}break;
   case'hurt':e.vx*=Math.exp(-dt*6);if(e.t<=0){e.st='walk';e.cd=rnd(.3,1);if(e.ai=='fly')e.fly=1}break;
   case'air':case'dying':e.vy+=1750*dt;e.y+=e.vy*dt;if(e.y>=0){e.y=0;if(e.st=='dying'){e.vy=0;e.vx*=.9;if(e.t<=0)e.gone=1}else if(e.vy>520){e.vy=-e.vy*.32;e.y=-1;fxDust(e.x,e.z,4,150)}else{e.vy=0;e.st='down';e.t=.55;e.jug=0;fxDust(e.x,e.z,4,150)}}e.t=e.t;break;
   case'down':e.vx*=.86;if(e.t<=0){e.st='walk';e.cd=rnd(.4,1.1);if(e.ai=='fly'){e.fly=1}}break}
  e.x+=e.vx*dt;e.z=clamp(e.z+(e.vz||0)*dt,g.zr[0]-6,g.zr[1]+4);if(e.st!='walk'&&e.st!='air')e.vz=0;
  const L=g.cam-90,R=g.cam+W+90;if(e.st=='air'||e.st=='hurt'||e.st=='dying')e.x=clamp(e.x,g.cam+20,g.cam+W-20);else e.x=clamp(e.x,L-260,R+260)}
function foePose(e){const w=e.ph;switch(e.st){
  case'walk':{if(e.taunt){const f=Math.floor(time*8+e.ph)%4;return['ta'+f,pose({sx:-10,sy:-150,sa:-90,jaw:30,hy:-Math.abs(Math.sin(f/4*PI))*14,an:.2,blink:1})]}
   if(e.fly){const f=Math.floor((time*16+e.ph*3)%8);return['fl'+f,pose({tr:20,lx:-30,ly:-30,rx:-6,ry:-30,sx:-20,sy:-50,jaw:14}),f/8*2*PI/(e.look.flap||9)]}
   if(Math.hypot(e.vx,e.vz)<22){const f=Math.floor(time*5+e.ph)%4,b=Math.sin(f*PI/2);return['id'+f,pose({hy:b*2,sy:-64+b*3,sa:-118+b*3,jaw:5+b*2}),f*.5]}
   const f=Math.floor(w/(2*PI)*8)&7,a=f/8*2*PI;return['wk'+f,pose({tr:10,hy:-Math.abs(Math.sin(a))*8+2,lx:-4+Math.cos(a)*32,ly:-Math.max(0,-Math.sin(a))*20,rx:6-Math.cos(a)*32,ry:-Math.max(0,Math.sin(a))*20,sx:-42-Math.cos(a)*12,sy:-66,sa:-128,jaw:9,fx:46+Math.cos(a)*8}),f*.4]}
  case'wind':return e.sh?['ws',pose({sx:-46,sy:-96,sa:e.T.shot=='flecha'?0:-150,tr:-12,fx:64,fy:-90,jaw:20})]:e.gr?['wg',pose({sx:-10,sy:-150,sa:-60,fx:50,fy:-150,tr:-14,jaw:34,hy:-6})]:['wi',pose({sx:-30,sy:-128,sa:-170,tr:-16,hr:-8,jaw:22,hy:4})];
  case'str':return['st'+(e.t>.09?0:1),e.t>.09?pose({sx:46,sy:-110,sa:-30,tr:12,hx:12,rx:44,lx:-26,jaw:32}):pose({sx:58,sy:-62,sa:40,tr:20,hx:18,rx:46,lx:-30,jaw:28})];
  case'grab':return['gr',pose({sx:70,sy:-120,sa:-20,fx:76,fy:-120,tr:8,jaw:36,hx:8})];
  case'rec':return e.sh?['rs',pose({sx:40,sy:-92,sa:0,tr:8,fx:60,fy:-88,jaw:12})]:['rc',pose({sx:50,sy:-50,sa:60,tr:14,hx:10,rx:38,jaw:10})];
  case'blk':return['bk',pose({sx:30,sy:-90,sa:-80,fx:46,fy:-90,fs:1,tr:-4,hy:8,jaw:2})];
  case'hurt':{const s=e.stn>0?Math.floor(time*10)%2:0;return['hu'+s,pose({tr:-22,hr:-16+s*14,jaw:32,an:0,sx:-56,sy:-96,sa:-150,fx:50,fy:-100,lx:-22,rx:30})]}
  case'air':case'dying':{const f=Math.floor(clamp((e.vy+500)/250,0,3));return['ai'+f,pose({rot:[-30,-60,-95,-120][f],jaw:34,an:0,sx:-60,sy:-120,sa:-150,fx:60,fy:-120,lx:-28,ly:-14,rx:34,ry:-24,blink:e.st=='dying'})]}
  default:return['dn',pose({rot:-88,jaw:26,an:0,blink:1,sx:-60,sy:-90,sa:-170,fx:50,fy:-110,lx:-12,rx:30,ry:-10})]}}
/* sprites en caché: cada pose de cada enemigo se dibuja una sola vez por etapa */
const SPR=new Map();const SX=250,SY=300,SW=520,SH=350;
function sprite(id,look,key,po,t,sc){const k=id+key;let s=SPR.get(k);if(!s){const q=PX*Math.min(1.2,sc)*.9;s=document.createElement('canvas');s.width=SW*q;s.height=SH*q;const x=s.getContext('2d');x.scale(q,q);x.translate(SX,SY);rig(x,look,po,t||0);if(SPR.size>190){const f=SPR.keys().next().value;SPR.delete(f)}}else SPR.delete(k);SPR.set(k,s);return s}
/* ---------- efectos ---------- */
const fxDust=(x,z,n,sp)=>{for(let i=0;i<n;i++)g.fx.push({k:'puff',x:x+rnd(-12,12),z,y:-3,vx:rnd(-sp,sp)*.5,vy:-rnd(20,80),l:rnd(.3,.6),m:.6,r:rnd(9,20),c:g.S.wat||g.S.mode=='raft'?'#d8f6ff':bgT&&bgT.part=='nieve'?'#fff':'#f3d9a6'})};
const fxSpark=(x,z,y,c,n)=>{for(let i=0;i<n;i++){const a=rnd(7),s=rnd(140,430);g.fx.push({k:'spk',x,z,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.14,.3),m:.3,r:rnd(4,9),c})}if(n>3)g.fx.push({k:'star',x,z,y,vx:0,vy:0,l:.12,m:.12,r:n>7?64:42,c})};
const fxRing=(x,z,r,c)=>g.fx.push({k:'ring',x,z:z+1,y:0,vx:0,vy:0,l:.36,m:.36,r,c});
const fxText=(x,z,y,s,c,l=.9)=>g.fx.push({k:'txt',x,z:z+300,oz:z,y,vx:0,vy:-46,l,m:l,s,c});
const fxNum=(x,z,y,s,c,r=1)=>{if(g.fx.length<170)g.fx.push({k:'num',x,z:z+300,oz:z,y,vx:rnd(-50,50),vy:-190,l:.62,m:.62,s:''+s,c,r})};
const fxBolt=(x,z,c)=>{const p=[];for(let i=0;i<8;i++)p.push([x+rnd(-24,24)*(i<7),z-470+i*67]);p[7]=[x,z];g.fx.push({k:'bolt',x,z:z+2,y:0,vx:0,vy:0,l:.2,m:.2,p,c})};
const toast=(a,b)=>{Game.toasts.push({a,b,t:0})};
/* ---------- objetos del escenario ---------- */
function breakProp(q){if(q.broken)return;q.broken=1;gx('boom');g.shake=6;for(let i=0;i<10;i++)g.fx.push({k:'bit',x:q.x+rnd(-30,30),z:q.z+2,y:-rnd(70),vx:rnd(-260,260),vy:-rnd(150,420),l:rnd(.5,.9),m:.9,r:rnd(5,11),c:q.k=='roca'?'#9fb0ab':q.k=='x'?'#8c5a3c':'#66b344'});loot(q)}
function loot(q){const v=q.v;if(!v){for(let i=0;i<4;i++)drop(q.x,q.z+40,'oro',2+(g.S.i/5|0));if(rnd()<.5)drop(q.x,q.z+40,'sopaipilla');return}
  if(v.startsWith('pet:'))drop(q.x,q.z+40,'mascota',v.slice(4));else drop(q.x,q.z+40,'arma',v)}
function hitProp(q,p,D0){if(q.k=='npc'){q.vy=-300;q.y=-1;q.ouch=1.8;return}
  if(q.k=='roca'){gx('block');if(!q.said){q.said=1;fxText(q.x,q.z,-150,'Dura como suegra. ¿Y una bomba?','#fff',1.6)}return}
  if(q.k=='x'){if(!D0.hv){fxText(q.x,q.z,-60,'Golpe Fuerte para cavar','#fff',.8);return}q.hp-=p.s.fx.dig?9:1;gx('dig');fxDust(q.x,q.z,7,240);if(q.hp<=0){breakProp(q);save.digs=(save.digs||0)+1;if(save.digs>=10)award('tesoros')}return}
  q.hp--;q.sh=.3;gx('hit');if(q.hp<=0)breakProp(q)}
/* ---------- armado de la etapa ---------- */
function startStage(S,opt={}){SPR.clear();const R=rng(S.i*97+13);
  g={S,ins:!!opt.ins,dm:opt.ins?4:1,ps:[],foes:[],shots:[],fx:[],eff:[],pick:[],props:[],lat:[],cam:0,scroll:0,shake:0,stop:0,att:0,maxAtt:2+(S.i>8)+(S.i>22),zr:[40,142],t:0,w:0,waves:[],lock:null,phase:'go',boss:null,cut:0,won:0,over:0,noAtk:true,usedMag:0,hits0:0,last:null,lastT:0,dir:1,opt,time:0,
    later(t,f){this.lat.push({t,f})}};
  buildBg(S.th);const ids=opt.ids||[Game.hid];ids.forEach((h,i)=>g.ps.push(mkPlayer(i,h,170-i*50)));
  if(S.arena){g.len=W;g.waves=S.arena.w.map(w=>({x:0,l:w}));g.end=0}
  else if(S.mode){g.len=W;g.auto=S.mode=='run'?'run':S.mode=='raft'?'raft':null;g.dur=S.mode=='arena'?0:52;if(S.mode!='run'){g.raft=1;g.zr=[46,136]}g.ob=2;g.sp=5;g.hit=0}
  else{let x=W*.55;for(let i=0;i<S.wv;i++){x+=i?620+R()*200:260;const n=Math.min(8,3+(i/2|0)+(S.i>8)+(S.i>20)+(R()<.4)),l=[];for(let k=0;k<n;k++){let t=S.mix[R()*S.mix.length|0];if(t=='bruto'&&(l.includes('bruto')||(i<2&&S.i<12)))t=S.mix[0];l.push(t)}if(i==S.wv-1&&S.mix.includes('bruto')&&!l.includes('bruto'))l[0]='bruto';g.waves.push({x,l})}g.len=x+W*.9;
    const ver=['fiesta','torre','cueva','huesos','lava','fabrica','muelle','barco','nave','arena','techo','templo','hielo','fome','fomenoche'].includes(S.th)?'cofre':'arbusto';const sec=[...(S.sec||[]),null,null,null],n=sec.length;sec.forEach((v,i)=>{const px=520+(g.len-900)*(i+.5)/n+R()*120,k=v?[ver,'roca','x'][i%3]:[ver,'cofre'][i%2];g.props.push({k,x:px,z:k=='x'?70+R()*50:30,hp:k=='x'?3:2,v,hit:1})});
    (S.npc||[]).forEach((id,i)=>{const N=NPCS[id];g.props.push({k:N.look||N.prop!='cartel'?'npc':'cartel',id,N,x:430+(g.len-800)*(i+.3)/Math.max(1,S.npc.length)+R()*160,z:24,y:0,vy:0,ouch:0,hit:N.look||N.prop=='moai'?1:0,s:pick(SIGNS)})});
    if(S.i>1)g.props.push({k:'cartel',x:430+R()*60,z:22,s:SIGNS[S.i%SIGNS.length]})}
  g.bosses=[S.boss,S.boss2].filter(Boolean);Snd.music(S.i>=33?'misterio':['cueca','cueca','batalla','cumbia','misterio','cueca','misterio','hielo','final'][S.w-1]);Game.mode='play';Game.paused=false;fxBanner(S.arena?S.arena.n:S.n,S.arena?'Aguanta 4 rondas':'Mundo '+S.w+' · '+WORLDS[S.w]);
  if(S.tut&&!opt.ins)g.tips=[[1.5,'Muévete y acércate a los raptores'],[7,'Golpe ×3 hace combo · Fuerte los manda a volar'],[14,'Escudo bloquea · Magia lanza tu poder'],[22,'Golpea arbustos y cofres: esconden cosas']]}
const fxBanner=(a,b)=>{Game.banner={a,b,t:0}};
function spawnWave(l){const list=[];for(let i=0;i<l.length;i++)if(typeof l[i+1]=='number'){for(let k=0;k<l[i+1];k++)list.push(l[i]);i++}else list.push(l[i]);const a=list.slice(0,Math.ceil(list.length*.6)),b=list.slice(a.length);const put=(L,o)=>L.forEach((t,i)=>{const s=(i+o)%3==2?-1:1;mkFoe(t,s>0?g.cam+W+60+i*46:g.cam-60-i*46,rnd(48,136))});put(a,0);g.res=b}
function stepWorld(dt){
  if(g.stop>0){g.stop-=dt;return}
  g.t+=dt;g.time+=dt;g.shake*=Math.exp(-dt*11);g.lastT-=dt;if(g.cut>0)g.cut-=dt;
  for(const l of g.lat)l.t-=dt;const due=g.lat.filter(l=>l.t<=0);g.lat=g.lat.filter(l=>l.t>0);for(const l of due)l.f();
  g.att=0;for(const e of g.foes)if(e.st=='wind'||e.st=='str'||e.st=='grab')g.att++;
  for(const p of g.ps)stepPlayer(p,dt);for(const e of [...g.foes])stepFoe(e,dt);g.foes=g.foes.filter(e=>!e.gone);
  for(const o of g.eff){o.t+=dt;o.upd&&o.upd(o,dt)}g.eff=g.eff.filter(o=>o.t<o.life);
  stepShots(dt);
  for(const k of g.pick){k.t+=dt;if(k.y<0||k.vy<0){k.vy+=1300*dt;k.y+=k.vy*dt;k.x+=k.vx*dt;if(k.y>=0){k.y=0;k.vy=k.vy>240?-k.vy*.4:0}}k.x=clamp(k.x,g.cam+30,g.cam+W-30);if(k.t>.35)for(const p of g.ps)if(p.st!='dead'&&Math.abs(p.x-k.x)<50&&Math.abs(p.z-k.z)<34&&p.y>-90)takePick(k,p)}g.pick=g.pick.filter(k=>!k.got&&(k.t<14||k.k=='arma'||k.k=='mascota'));
  for(const b of g.fx){b.l-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.k=='num')b.vy+=420*dt;if(b.k=='bit')b.vy+=1200*dt;if(b.k=='puff')b.vx*=1-3*dt}g.fx=g.fx.filter(b=>b.l>0);
  for(const q of g.props){if(q.sh>0)q.sh-=dt;if(q.k=='npc'){q.ouch-=dt;if(q.y<0){q.vy+=1700*dt;q.y=Math.min(0,q.y+q.vy*dt)}}}
  if(g.tips&&g.tips.length&&g.t>g.tips[0][0])fxBanner('',g.tips.shift()[1]);
  director(dt);
  // cámara
  const al=g.ps.filter(p=>p.st!='dead'),mx=(al.length?al:g.ps).reduce((s,p)=>s+p.x+p.f*30,0)/(al.length||g.ps.length);if(!g.S.mode&&!g.S.arena){let c0=mx-W*.45;c0=Math.max(c0,g.minCam||0);c0=Math.min(c0,g.lock!==null?g.lock:g.len-W);g.cam=lerp(g.cam,Math.max(0,c0),1-Math.exp(-dt*4))}
  if(g.auto)g.scroll+=dt*(g.auto=='run'?430:220);
  if(!g.over&&!g.won&&g.ps.every(p=>p.st=='dead')){g.over=1;g.later(2,()=>{Game.lose()})}}
function director(dt){const S=g.S;if(g.won||g.over)return;const alive=g.foes.filter(e=>e.hp>0&&!e.free).length;
  if(g.auto&&g.dur>0){g.dur-=dt;g.ob-=dt;g.sp-=dt;if(g.ob<=0){g.ob=rnd(.95,1.7);const z=g.ps[0].z+rnd(-20,20),k=S.ob=='roca'?'pez':S.ob;g.shots.push({k,own:'f',src:null,x:g.cam+W+60,z:clamp(z,44,138),y:k=='pez'?-10:0,vx:k=='barril'?-600:k=='pez'?-520:-430,vz:0,vy:k=='pez'?-520:0,gr:k=='pez'?900:0,r:34,d:7+S.i,life:5,ob:1,vyk:-260,bnc:k=='pez'||k=='barril'?1:0})}
    if(g.sp<=0&&g.dur>6){g.sp=7.5;const n=Math.min(4,2+(S.i/8|0));for(let i=0;i<n;i++)mkFoe(pick(S.mix),i%2?g.cam+W+80+i*30:g.cam-80,rnd(50,132))}return}
  if(S.arena||!S.mode){
    if(g.lock===null){const w=g.waves[g.w];if(w){const lead=Math.max(...g.ps.map(p=>p.x));if(S.arena||lead>w.x){g.lock=S.arena?0:Math.max(g.minCam||0,w.x-W*.5);g.minCam=g.lock;spawnWave(w.l);g.w++;if(S.arena)fxBanner('Ronda '+g.w,'')}return}}
    else{if(alive<=1&&g.res&&g.res.length){const r=g.res;g.res=null;r.forEach((t,i)=>mkFoe(t,i%2?g.cam-70-i*40:g.cam+W+70+i*40,rnd(48,136)))}else if(alive==0&&!(g.res&&g.res.length)&&!g.boss){g.lock=null;if(!S.arena){g.goT=2.4;gx('ok')}}return}}
  if(alive>0||g.boss)return;
  if(g.bosses.length){const lead=Math.max(...g.ps.map(p=>p.x));if(!S.mode&&!S.arena&&!g.b1&&lead<g.len-W*.75)return;g.b1=1;if(!S.mode&&!S.arena){g.lock=g.len-W;g.minCam=g.cam;if(g.cam<g.len-W-6)return}spawnBoss(g.bosses.shift());return}
  if(!S.mode&&!S.arena&&!S.boss){const lead=Math.max(...g.ps.map(p=>p.x));if(lead<g.len-150)return}
  win()}
function win(){if(g.won)return;g.won=1;Snd.music(null);gx('win');for(const p of g.ps){p.inv=9;if(p.st!='dead')p.st='free'}fxBanner('¡BACÁN!',g.S.arena?'Ganaste la arena':'Etapa superada');g.later(2.8,()=>Game.stageDone())}
function stepShots(dt){for(const s of g.shots){s.life-=dt;s.vy+=(s.gr||0)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=(s.vz||0)*dt;s.t=(s.t||0)+dt;
    if(s.home){const p=near(s);s.vx=lerp(s.vx,sgn(p.x-s.x)*(s.hv||230),dt*1.5);s.z=lerp(s.z,p.z,dt*1.4);s.y=lerp(s.y,p.y-80,dt*2)}
    if(s.y>=0&&(s.gr||s.fall)){if(s.bnc){s.y=0;s.vy=-Math.abs(s.vy)*(s.k=='pez'?1:.8)}else{s.y=0;s.life=0;if(s.land)s.land(s);else fxDust(s.x,s.z,2,90);continue}}
    if(s.own=='p'){for(const e of g.foes){if(e.hp<=0||e.hid||(s.hs&&s.hs.has(e)))continue;if(Math.abs(e.x-s.x)<s.r+e.w0&&Math.abs(e.z-s.z)<(e.boss?54:32)&&s.y>e.y-e.h-20&&s.y<e.y+24){if(s.k=='bomba'){s.life=0;s.land(s);break}hurtF(e,s.d,{src:s.src,mag:s.mag,st:s.st,kb:s.kb||100,vy:s.vy0||(e.y<0?-220:0),x:s.x-s.vx*.05,auto:s.back});if(s.pierce){(s.hs=s.hs||new Set()).add(e)}else{s.life=0;break}}}}
    else for(const p of g.ps){if(p.st=='dead'||(s.hs&&s.hs.has(p)))continue;if(Math.abs(p.x-s.x)<s.r+20&&Math.abs(p.z-s.z)<(s.zr||26)&&s.y>p.y-(s.ob&&!s.bnc?60:165)&&s.y<p.y+30){if(p.inv>0)continue;const h=hurtP(p,s.d,{x:s.x,st:s.st,kb:s.kb||150,vy:s.ob?-360:s.vyk||0,unb:s.ob||s.unb});if(s.ob){(s.hs=s.hs||new Set()).add(p);g.hit++}else if(!s.pierce){s.life=0}else(s.hs=s.hs||new Set()).add(p);break}}
    if(s.x<g.cam-200||s.x>g.cam+W+300)s.life=0}
  g.shots=g.shots.filter(s=>s.life>0)}
