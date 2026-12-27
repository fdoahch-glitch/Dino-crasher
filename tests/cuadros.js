/* Con más cuadros por segundo el juego debe ir a la misma velocidad y dibujar los pasos intermedios. Uso: node tests/cuadros.js */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch({args:['--disable-frame-rate-limit','--disable-gpu-vsync']}),url='file://'+path.resolve(__dirname,'../index.html');
 const c=await b.newContext({viewport:{width:640,height:360}}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.waitForTimeout(700);
 const R=await p.evaluate(async()=>{const o=[],es=ms=>new Promise(r=>setTimeout(r,ms));save.opt.cal=0;resize();Snd.on=Snd.mus=false;
  for(const f of[1,3,5]){save.opt.fps=f;Game.go(STAGES[0],false,0);g.ps[0].inv=99;await es(2600);const q=g.ps[0];let cu=0,mal=0,pas=0,ux=null;const dw=drawWorld,sw=stepWorld;stepWorld=dt=>{pas++;sw(dt)};drawWorld=X=>{cu++;if(ux!==null&&g.ps[0].x<ux-1)mal++;ux=g.ps[0].x;dw(X)};
   held.r=1;const t0=performance.now(),x0=q.x;await es(3000);const s=(performance.now()-t0)/1000;held.r=0;drawWorld=dw;stepWorld=sw;o.push({pide:FPS[f].n,fps:Math.round(cu/s),pasos:Math.round(pas/s),avance:Math.round((q.x-x0)/s),saltosAtras:mal})}
  // dibujar entre dos pasos no cambia el mundo
  Game.hold=1;await es(60);const foto=()=>JSON.stringify([g.cam,g.scroll,g.fx.length,g.foes.map(e=>[e.x,e.y,e.z]),g.ps.map(p=>[p.x,p.y,p.z,p.p])]);g.ps[0].vx=300;tick(1/60,1,.4);const a=foto();for(const k of[.1,.5,.9])tick(1/240,0,k);return{o,igual:a==foto()}});
 console.log(JSON.stringify(R));assert.deepEqual(err,[]);assert(R.igual);const[a,...M]=R.o;assert(a.fps<=62);for(const m of M){assert(m.fps>70,'no pasó de 60');assert(Math.abs(m.pasos-60)<=3,'el mundo cambió de velocidad');assert.equal(m.saltosAtras,0)}
 console.log('OK cuadros');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
