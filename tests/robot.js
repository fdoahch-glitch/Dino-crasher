/* Robot que juega las 36 etapas en simulación acelerada, sin dibujar cada cuadro.
   Uso: node tests/robot.js [desde] [hasta] [terrible]   (requiere Playwright)
   Con SEGUIDO=1 juega de corrido con un solo dino, ganando nivel como una persona. */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const a=+(process.argv[2]||0),z=+(process.argv[3]||35),ins=!!process.argv[4];const b=await chromium.launch();const p=await b.newPage({viewport:{width:780,height:360}});const errs=new Set();p.on('pageerror',e=>errs.add(e.stack.split('\n').slice(0,3).join(' | ')));
await p.addInitScript(()=>{window.__m=1});await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
let bad=0;for(let i=a;i<=z;i++){let r;try{r=await p.evaluate(([i,ins,seg])=>{
  Game.hold=1;const ids=['chile','arackar','ataca','stego'];Game.hid=ids[i%4];const d=save.chars[Game.hid]=null||charData(Game.hid);const lv=ins?Math.min(99,42+i):Math.round(1+i*1.15);d.lv=lv;d.xp=0;const pt=1+2*Math.min(lv-1,19)+Math.max(0,lv-20);const q=pt/4;d.at={F:Math.min(40,2+q*1.5|0),M:2+q*.6|0,D:Math.min(40,2+q*1.2|0),A:2+q*.7|0};d.it={pocion:3,bomba:3,completo:3};d.w=Object.values(WEAPONS).filter(w=>w.lv<=lv).sort((a,b)=>(b.F+b.D*.5)-(a.F+a.D*.5))[0].id;
  if(seg){Game.hid='chile';let o=window.__d||{lv:1,xp:0,pts:1,at:{F:2,M:2,D:2,A:2}};Object.assign(d,JSON.parse(JSON.stringify(o)));save.chars={chile:d};d.w='delgada';let k=0;while(d.pts>0){d.pts--;const c='FDFMDA'[k++%6];if(d.at[c]<40)d.at[c]++}const ow=Object.values(WEAPONS).filter(w=>w.lv<=d.lv&&save.weaps[w.id]).sort((a,b)=>(b.F+b.D*.5)-(a.F+a.D*.5))[0];if(ow)d.w=ow.id;for(const s of STAGES.slice(0,i))for(const v of s.sec||[])if(!v.startsWith('pet:')&&(WEAPONS[v].lv+i)%2)save.weaps[v]=1}
  Game.go(STAGES[i],ins);let deaths=0,t=0,use=0,seen=new Set(),lastDraw=0,st='';const pr=(k)=>{pads[0].q.push(k)};let cd=0,stuck=0;const phases=new Set();
  while(Game.mode=='play'&&t<900){const p=g.ps[0],P=pads[0];P.x=P.y=0;P.S=P.M=0;P.L=0;
    if(p.st=='dead'&&p.y==0){deaths++;p.st='free';p.hp=p.s.hp;p.inv=2;g.over=0;g.lat=g.lat.filter(l=>l.t<0)}
    for(const e of g.foes)if(e.boss)seen.add(e.id+(e.fz?':'+Math.floor(e.fz):''));
    if(p.hp<p.s.hp*.3&&p.cd.it.pocion>0){p.item='pocion';pr('I')}
    const F=g.foes.filter(e=>e.hp>0&&!e.hid&&!(e.inv&&!e.nodo)).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x));let e=F.find(e=>e.nodo)||F.find(e=>e.cris&&e.y>-60)||F[0];cd-=1/60;
    const ob=g.shots.find(s=>s.ob&&!s.bnc&&s.x-p.x>0&&s.x-p.x<150&&Math.abs(s.z-p.z)<34);if(ob&&p.y==0)pr('J');
    if(p.grab)P.x=Math.random()<.5?-1:1;else if(e){const dx=e.x-p.x,dz=e.z-p.z,R=60+e.w0;
      if(e.id=='volcan'&&p.big<=0&&p.cd.it.completo>0&&Math.abs(dx)<R+60){p.item='completo';if(p.st=='free')pr('I')}
      if(e.only=='mag'){if(Math.abs(dz)>14)P.y=Math.sign(dz);else if(p.mp>10&&p.st=='free'&&cd<=0){p.f=Math.sign(dx)||1;castProj(p);p.mp-=10;cd=.5}}
      else{if(Math.abs(dx)>R)P.x=Math.sign(dx);else if(Math.abs(dx)<20&&e.w0<60)P.x=-p.f;if(Math.abs(dz)>12)P.y=Math.sign(dz);if(Math.abs(dx)<R+60&&Math.abs(dz)<34&&cd<=0){if(Math.sign(dx)!=p.f)P.x=Math.sign(dx);if(e.y<-150&&p.y==0)pr('J');pr(Math.random()<.72?'L':'H');cd=.14;if(p.mp>40&&Math.random()<.05&&p.y==0&&p.st=='free'&&!p.atk)magic(p,'area')}}}
    else if(g.pick.some(k=>k.k=='completo')){const k=g.pick.find(k=>k.k=='completo');P.x=Math.sign(k.x-p.x);P.y=Math.sign(k.z-p.z)}else if(!g.S.mode)P.x=1;
    stepWorld(1/60);t+=1/60;if(t-lastDraw>1.5&&Game.mode=='play'){lastDraw=t;tickDraw()}
    if(!isFinite(p.x+p.y+p.hp)||g.foes.some(e=>!isFinite(e.x+e.y+e.z+e.hp))){st='NaN '+(g.foes.find(e=>!isFinite(e.x+e.y+e.z+e.hp))||{id:'jugador'}).id;break}}
  function tickDraw(){CX.setTransform(PX,0,0,PX,0,0);time=t;drawWorld(CX);drawHud(CX);drawBanner(CX)}
  if(seg)window.__d=JSON.parse(JSON.stringify(d));const ok=Game.mode!='play';if(!ok)st+=' vivos:'+g.foes.map(e=>(e.n||e.type)+'/'+e.st+'/'+(e.hp|0)+'@'+(e.x-g.cam|0)+','+(e.y|0)).join(';')+' lock '+g.lock+' x '+(g.ps[0].x|0)+'/'+(g.len|0);
  if(ok&&UI.scr=='lose')st='perdió';return{ok:ok&&UI.scr=='res',t:t|0,deaths,lv:d.lv,oro:d.oro,seen:[...seen].join(','),st}},[i,ins,!!process.env.SEGUIDO])}catch(e){r={ok:false,st:e.message.split('\n').slice(0,5).join(' | ')}}
 if(!r.ok)bad++;console.log(`${r.ok?'OK ':'MAL'} ${i+1} ${r.t}s muertes:${r.deaths} nv:${r.lv} oro:${r.oro} ${r.seen||''} ${r.st||''}`)}
for(const e of errs)console.log('ERROR',e);await b.close();process.exit(bad||errs.size?1:0)})();
