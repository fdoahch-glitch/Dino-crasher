/* Prueba corta de entradas de jefes, animales para montar, escenarios que se mueven, rescates y partidas viejas. Uso: node tests/epico.js */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:900,height:415},deviceScaleFactor:1})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
 const r=await p.evaluate(()=>{Game.hold=1;const T=tick;tick=()=>{};Snd.init();const out={jefes:{},plat:{},mont:{}};
  const pinta1=()=>{CX.setTransform(PX,0,0,PX,0,0);drawWorld(CX);drawHud(CX)};
  const parte=(i,n)=>{Game.hid='ataca';const d=charData('ataca');d.ck=null;d.lv=40;Game.go(STAGES[i],false,0);cargaParte(n<0?nPartes(i)+n:n);g.tips=null;return g.ps[0]};
  const corre=(s,f)=>{for(let i=0;i<s*60;i++){stepWorld(1/60);if(i%30==0)pinta1();if(f&&f())return i/60}return -1};
  for(const id in ENTRA){const S=STAGES.find(s=>s.boss==id||s.boss2==id),q=parte(S.i,-1),arma=()=>{g.ev=[];g.bosses=[];g.b1=1;g.foes=[];g.props=[];g.lat=[];g.cam=g.minCam=g.lock=g.len-W;q.x=g.cam+300;spawnBoss(id)};
   save.ent={};arma();let v=q.hp;const t=corre(13,()=>!g.ent),e=g.boss;const d1=[e.inv,e.hid,Math.round(e.x-g.cam),q.hp-v,e.hp/e.max].join();const bien=t>4&&e.x>g.cam&&e.x<g.cam+W+300&&q.hp==v&&e.hp==e.max;q.inv=99;corre(3);const sigue=g.props.filter(o=>o.k=='extra').length;
   arma();corre(.7);pads[0].q.push('L');const s=corre(.2,()=>!g.ent)>=0;corre(1);out.jefes[id]={t:+t.toFixed(1),bien,d:d1,sigue,salta:s}}
  TRAMOS.forEach(([k],i)=>{if(out.plat[k])return;const q=parte(i,-2);const vistos=new Set();const t=corre(75,()=>{q.hp=q.s.hp;q.inv=1;for(const e of g.foes)if(g.t%9<.02)e.hp=Math.min(e.hp,1);if(g.plat&&g.plat.gen)vistos.add(g.plat.n);if(g.dur<=0)for(const e of g.foes)e.gone=1;return g.sale});out.plat[k]={t:+t.toFixed(0),giros:vistos.size}});
  for(const m in MONT){const q=parte(10,1);g.ev=[];g.props=[];g.props.push(montura(m,q.x+20,q.z));corre(.6);const sube=!!q.mon,e=mkFoe('raptor',q.x+90,q.z);e.hp=e.max=1e5;q.mon.cd=0;q.f=1;q.pad.q.push('H');corre(1.4);const pega=e.hp<1e5;if(!q.mon)subir(q,montura(m,0,0));q.mon.hp=MONT[m].vida;g.foes=[];q.hp=50;let n=0;while(q.mon&&n<9){q.inv=0;q.st='free';hurtP(q,30,{x:q.x+40});n++}out.mont[m]={sube,pega,cubre:q.hp==50&&n==MONT[m].vida}}
  const resc=ok=>{parte(5,1);g.ev=[{k:'y',x:0,i:0}];g.w=0;g.props=[];const l=save.resc||0;corre(.3);const a=g.ac;if(ok)while(!a.gr.listo)golpeGrua(a.gr,g.ps[0],{hv:1});else a.tm=.1;corre(4,()=>{for(const e of g.foes)e.gone=1;g.ps[0].inv=1;return!g.ac});return{fin:!g.ac||a.ok,cuenta:(save.resc||0)-l,ald:g.props.filter(o=>o.ald).length}};out.si=resc(1);out.no=resc(0);
  const u=PARTES[3].length-2,s={lib:{3:{'0.3':1,[u+'.2']:1}},chars:{a:{ck:{i:3,n:u}},b:{ck:{i:3,n:1}}}};mudaPartida(s);mudaPartida(s);out.muda=JSON.stringify(s.lib[3])==JSON.stringify({'0.3':1,[(u+1)+'.2']:1})&&s.chars.a.ck.n==u+1&&s.chars.b.ck.n==1;
  out.jaulas=TOTAL_ALD;tick=T;return out});
 console.log(JSON.stringify(r));for(const k in r.jefes)assert(r.jefes[k].bien&&!r.jefes[k].sigue&&r.jefes[k].salta,'jefe '+k);for(const k in r.plat)assert(r.plat[k].t>45&&r.plat[k].giros>=5,'tramo '+k);for(const k in r.mont)assert(r.mont[k].sube&&r.mont[k].pega&&r.mont[k].cubre,'montura '+k);
 assert(r.si.fin&&r.si.cuenta==1&&r.no.fin&&r.no.cuenta==0&&r.muda&&r.jaulas==201);assert.deepEqual(err,[]);console.log('OK epico');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
