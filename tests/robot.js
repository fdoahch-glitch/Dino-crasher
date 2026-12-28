/* Robot que juega las 36 etapas completas en simulación acelerada y mide cuánto duran.
   Uso: node tests/robot.js [desde] [hasta] [terrible]   (requiere Playwright)
   DIF=0, 1 o 2 elige Fácil, Normal o Difícil.
   CUENTO=queso, micro o sueno juega ese cuento de Fernando (desde y hasta no se usan).
   Con SEGUIDO=1 juega de corrido con un solo dino, ganando nivel como una persona.
   El tiempo cuenta la pelea y las páginas del Libro, no los menús, las cinemáticas ni las tiendas. */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const CU=process.env.CUENTO||'',a=CU?35:+(process.argv[2]||0),z=CU?35:+(process.argv[3]||35),ins=!!process.argv[4];const b=await chromium.launch();const p=await b.newPage({viewport:{width:780,height:360}});const errs=new Set();p.on('pageerror',e=>errs.add(e.stack.split('\n').slice(0,3).join(' | ')));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
let bad=0,tot=0;for(let i=a;i<=z;i++){let r;try{r=await p.evaluate(([i,ins,seg,dif,cu])=>{
  Game.hold=1;const ids=['chile','arackar','ataca','stego'];Game.hid=ids[i%4];const d=charData(Game.hid);const lv=ins?Math.min(99,42+i):Math.round(1+i*1.4);d.lv=lv;d.xp=0;d.ck=null;d.pr=i;const pt=1+2*Math.min(lv-1,19)+Math.max(0,lv-20),q=pt/4;d.at={F:Math.min(40,2+q*1.5|0),M:2+q*.6|0,D:Math.min(40,2+q*1.2|0),A:2+q*.7|0};d.it={pocion:3,bomba:3,completo:3};d.w=Object.values(WEAPONS).filter(w=>w.lv<=lv&&w.id!='cetro').sort((a,b)=>(b.F+b.D*.5)-(a.F+a.D*.5))[0].id;
  if(seg){Game.hid='chile';let o=window.__d||{lv:1,xp:0,pts:1,at:{F:2,M:2,D:2,A:2}};Object.assign(d,JSON.parse(JSON.stringify(o)));save.chars={chile:d};d.pr=i;d.ck=null;d.w='delgada';let k=0;while(d.pts>0){d.pts--;const c='FDFMDA'[k++%6];if(d.at[c]<40)d.at[c]++}const ow=Object.values(WEAPONS).filter(w=>w.lv<=d.lv&&save.weaps[w.id]).sort((a,b)=>(b.F+b.D*.5)-(a.F+a.D*.5))[0];if(ow)d.w=ow.id;for(const s of STAGES.slice(0,i))for(const v of s.sec||[])if(!v.startsWith('pet:')&&(WEAPONS[v].lv+i)%2)save.weaps[v]=1}
  save.opt.dif=dif;if(cu){d.pr=36;save.cue={};cuentoJuega(cu,1)}else Game.go(STAGES[i],ins);let deaths=0,t=0,extra=0,seen=new Set(),lastDraw=0,st='',mc=0,sup=0;const pr=k=>pads[0].q.push(k);let cd=0;const PT=[];let t0=0,evT=0,evK=null;const lentos=[];
  while(Game.mode=='play'&&t<(cu?4200:2400)){if(Game.pag){PT.push(t-t0|0);t0=t;cargaParte(Game.pag.n);Game.pag=null;extra+=4}
    const p=g.ps[0],P=pads[0];P.x=P.y=0;P.S=P.M=0;P.L=0;P.V=0;mc=Math.max(mc,p.mc);
    if(g.ac!==evK){evK=g.ac;evT=t}else if(evK&&t-evT>75&&!evK.av){evK.av=1;lentos.push(g.parte+evK.k)}
    if(p.st=='dead'&&p.y==0){deaths++;p.st='free';p.hp=p.s.hp;p.inv=2;g.over=0;g.lat=g.lat.filter(l=>l.t<0);if(g.ps.every(p=>p.st=='free'))0}
    for(const e of g.foes)if(e.boss)seen.add(e.id+(e.fz?':'+Math.floor(e.fz):''));
    if(p.hp<p.s.hp*.3&&p.cd.it.pocion>0){p.item='pocion';pr('I')}
    cd-=1/60;const F=g.foes.filter(e=>e.hp>0&&!e.hid&&!(e.inv&&!e.nodo)).sort((a,b)=>Math.abs(a.x-p.x)+Math.abs(a.z-p.z)-Math.abs(b.x-p.x)-Math.abs(b.z-p.z));let e=F.find(e=>e.nodo)||F.find(e=>e.cris&&e.y>-60)||F[0];
    const T=g.props.filter(q=>!q.broken&&!q.open&&!q.listo&&(['jaula','totem','pinata','grua','preso'].includes(q.k)||(q.k=='cofrex'&&g.ac&&g.ac.ll))&&Math.abs(q.x-g.cam-W/2)<W/2)[0],K=g.pick.find(k=>['llavecita','ingre'].includes(k.k));
    const ob=g.shots.find(s=>s.ob&&!s.bnc&&s.x-p.x>0&&s.x-p.x<150&&Math.abs(s.z-p.z)<34);if(ob&&p.y==0)pr('J');
    if(p.pw>=100&&F.length>2&&p.st=='free'&&p.y==0&&!p.atk&&Math.random()<.02){pr('E');sup++}
    const w=e&&e.st=='wind'&&Math.abs(e.x-p.x)<150&&Math.random()<.03;if(w)pr('R');
    if(p.grab)P.x=Math.random()<.5?-1:1;
    else if(K&&(!e||Math.abs(e.x-p.x)>110)){P.x=Math.sign(K.x-p.x);if(Math.abs(K.z-p.z)>8)P.y=Math.sign(K.z-p.z)}
    else if(T&&(!e||Math.abs(e.x-p.x)>200||T.k=='totem')){const dx=T.x-p.x,dz=T.z-p.z;if(Math.abs(dx)>90)P.x=Math.sign(dx);if(Math.abs(dz)>24)P.y=Math.sign(dz);if(Math.abs(dx)<120&&Math.abs(dz)<60&&cd<=0){p.f=Math.sign(dx)||1;pr('L');cd=.2}}
    else if(e){const dx=e.x-p.x,dz=e.z-p.z,R=60+e.w0;if(Math.abs(dx)>260)P.V=1;
      if(e.id=='volcan'&&p.big<=0&&p.cd.it.completo>0&&Math.abs(dx)<R+60){p.item='completo';if(p.st=='free')pr('I')}
      if(e.only=='mag'){if(Math.abs(dz)>14)P.y=Math.sign(dz);else if(p.mp>10&&p.st=='free'&&cd<=0){p.f=Math.sign(dx)||1;castProj(p);p.mp-=10;cd=.5}}
      else{if(Math.abs(dx)>R)P.x=Math.sign(dx);else if(Math.abs(dx)<20&&e.w0<60)P.x=-p.f;if(Math.abs(dz)>12)P.y=Math.sign(dz);if(Math.abs(dx)<R+60&&Math.abs(dz)<40&&cd<=0){if(Math.sign(dx)!=p.f)P.x=Math.sign(dx);if(e.y<-150&&p.y==0)pr('J');pr(Math.random()<.72?'L':'H');cd=.19;if(p.mp>40&&Math.random()<.05&&p.y==0&&p.st=='free'&&!p.atk)magic(p,Math.random()<.5?'area':'proj')}}}
    else if(g.pick.some(k=>k.k=='completo')){const k=g.pick.find(k=>k.k=='completo');P.x=Math.sign(k.x-p.x);P.y=Math.sign(k.z-p.z)}else if(!g.S.mode){P.x=1}
    stepWorld(1/60);t+=1/60;if(t-lastDraw>2&&Game.mode=='play'){lastDraw=t;tickDraw()}
    if(!isFinite(p.x+p.y+p.hp)||g.foes.some(e=>!isFinite(e.x+e.y+e.z+e.hp))){st='NaN '+(g.foes.find(e=>!isFinite(e.x+e.y+e.z+e.hp))||{id:'jugador'}).id;break}}
  function tickDraw(){CX.setTransform(PX,0,0,PX,0,0);time=t;drawWorld(CX);drawHud(CX);drawBanner(CX);drawCine(CX)}
  PT.push(t-t0|0);if(seg)window.__d=JSON.parse(JSON.stringify(d));const ok=Game.mode!='play';if(!ok)st+=' parte '+g.parte+' suceso '+(g.ac&&g.ac.k)+' vivos:'+g.foes.map(e=>(e.n||e.type)+'/'+e.st+'/'+(e.hp|0)+'@'+(e.x-g.cam|0)+','+(e.z|0)+','+(e.y|0)).join(';')+' lock '+g.lock+' x '+(g.ps[0].x|0)+'/'+(g.len|0);
  if(ok&&UI.scr=='lose')st='perdió';return{ok:ok&&UI.scr==(cu?'cuentofin':'res'),t:t+extra|0,deaths,lv:d.lv,oro:d.oro,seen:[...seen].join(','),st,PT:PT.join('+'),mc,sup,lentos:lentos.join(',')}},[i,ins,!!process.env.SEGUIDO,+(process.env.DIF||1),CU])}catch(e){r={ok:false,st:e.message.split('\n').slice(0,5).join(' | ')}}
 if(!r.ok)bad++;tot+=r.t||0;console.log(`${r.ok?'OK ':'MAL'} ${i+1} ${r.t}s (${r.PT}) muertes:${r.deaths} nv:${r.lv} oro:${r.oro} combo:${r.mc} poderes:${r.sup} ${r.seen||''} ${r.lentos?'lentos:'+r.lentos:''} ${r.st||''}`)}
console.log('Total: '+(tot/3600).toFixed(2)+' h');for(const e of errs)console.log('ERROR',e);await b.close();process.exit(bad||errs.size?1:0)})();
