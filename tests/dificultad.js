/* Prueba corta de la dificultad: elegirla en el mapa, que cambie la pelea, la pausa y el avance guardado. Uso: node tests/dificultad.js */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch(),err=[];for(const vp of[{width:844,height:390},{width:740,height:460}]){const p=await(await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:true})).newPage();p.on('pageerror',e=>err.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
 const tap=async id=>{await p.waitForTimeout(150);const q=await p.evaluate(id=>{const e=UI.list.find(e=>e.id==id);return e&&[innerWidth/2+(e.x+e.w/2-W/2)*scl,innerHeight/2+(e.y+e.h/2-H/2)*scl]},id);assert(q,'falta '+id);await p.touchscreen.tap(...q);await p.waitForTimeout(250)};
 await p.evaluate(()=>go2('map'));const m=[];
 for(const i of[0,1,2]){await tap('dif');if(process.env.FOTO&&!i)await p.screenshot({path:process.env.FOTO+vp.width+'.jpg',type:'jpeg'});await tap('d'+i);assert.equal(await p.evaluate(()=>UI.scr),'map');m.push(await p.evaluate(()=>{Game.go(STAGES[4],false,0);const e=mkFoe('raptor',400,60),q=g.ps[0];q.hp=9999;q.inv=0;const h=q.hp;hurtP(q,100,{x:500});const r={hp:e.max,d:h-q.hp,at:g.maxAtt};Game.toMap();return r}))}
 if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+'m'+vp.width+'.jpg',type:'jpeg'});
 console.log(JSON.stringify(m));assert(m[0].hp<m[1].hp&&m[1].hp<m[2].hp&&m[0].d<m[1].d&&m[1].d<m[2].d&&m[0].at<m[1].at&&m[1].at<m[2].at);
 await tap('dif');await tap('d3');assert.equal(await p.evaluate(()=>UI.scr+Game.ins),'diffalse','Terrible debe estar cerrado');
 const s=await p.evaluate(()=>{const d=charData(Game.hid);d.pr=36;Game.go(STAGES[4],false,0);Game.paused=true;return save.opt.dif});assert.equal(s,2);await tap('dif');assert.equal(await p.evaluate(()=>g.dif+''+g.dm+Game.paused),'00.5true');
 const x=await p.evaluate(()=>{Game.paused=false;save.opt.dif=2;Game.go(STAGES[4],false,0);Game.stageDone();const a=!!save.dur[4];save.opt.dif=0;Game.go(STAGES[5],false,0);save.opt.dif=2;ponDif();Game.stageDone();go2('map');return a&&!save.dur[5]});assert(x,'marca de difícil');
 await tap('dif');await tap('d3');assert.equal(await p.evaluate(()=>UI.scr+Game.ins),'maptrue')}
 // una partida antigua sin dificultad guardada queda en Normal
 assert.deepEqual(err,[]);console.log('OK dificultad');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
