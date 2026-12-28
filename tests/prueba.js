/* Prueba corta: abre el juego, recorre los menús con toques reales, pelea y revisa la pantalla girada. Uso: node tests/prueba.js */
const {chromium,devices}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch(),url='file://'+path.resolve(__dirname,'../index.html');
 for(const[n,vp]of[['horizontal',{width:844,height:390}],['vertical',{width:390,height:844}]]){
  const c=await b.newContext({viewport:vp,hasTouch:true,isMobile:true,deviceScaleFactor:2}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.waitForTimeout(900);
  // toca un punto del juego, esté girado o no
  const at=async(x,y)=>p.evaluate(([x,y])=>{const a=(x-W/2)*scl,d=(y-H/2)*scl;return rot?[innerWidth/2-d,innerHeight/2+a]:[innerWidth/2+a,innerHeight/2+d]},[x,y]);
  const tap=async id=>{const q=await p.evaluate(id=>{const e=UI.list.find(e=>e.id==id);return e&&[e.x+e.w/2,e.y+e.h/2]},id);assert(q,'falta el botón '+id);const[x,y]=await at(...q);await p.touchscreen.tap(x,y);await p.waitForTimeout(250)};
  const scr=()=>p.evaluate(()=>UI.scr);
  await tap('play');assert.equal(await scr(),'peli');await tap('skip');if(await scr()=='story')await tap('skip');assert.equal(await scr(),'sel');await tap('h_arackar');await tap('ok');assert.equal(await scr(),'map');await tap('go');assert.equal(await p.evaluate(()=>Game.mode),'play');
  if(process.env.FOTO)await p.waitForTimeout(400);
  const cdp=await c.newCDPSession(p),x0=await p.evaluate(()=>g.ps[0].x),[sx,sy]=await at(118,488),[ex,ey]=await at(180,488);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:sx,y:sy,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:ex,y:ey,id:1}]});
  const L=await p.evaluate(()=>TB().L),[lx,ly]=await at(L[0],L[1]);for(let i=0;i<14;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:ex,y:ey,id:1},{x:lx,y:ly,id:2}]});await p.waitForTimeout(60);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[{x:lx,y:ly,id:2}]});await p.waitForTimeout(140)}
  if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+n+'.jpg',type:'jpeg'});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const r=await p.evaluate(()=>({x:g.ps[0].x,rot}));assert(r.x>x0+60,'el dino no avanzó: '+x0+' '+r.x);assert.equal(r.rot,n=='vertical');
  // con el sonido encendido: recibir golpes y tocar cada efecto no debe fallar ni cambiar la velocidad
  const v=await p.evaluate(async()=>{Snd.init();const q=g.ps[0];for(let i=0;i<12;i++){q.inv=0;q.st='free';q.hp=q.s.hp;hurtP(q,1,q.x+50,{});await new Promise(r=>setTimeout(r,60))}for(const k of'swing swing2 hit hit2 ooh block jump land coin item lvl hurt die boom zap ice fire magic bow roar yawn ui ok no talk win drop dig'.split(' ')){const real=Snd.buf;Snd.last={};Snd.play(k);Snd.buf={};Snd.last={};Snd.play(k);Snd.buf=real}
   const t0=tick;let n=0;tick=()=>{if(n++<5)throw new Error('a propósito')};await new Promise(r=>setTimeout(r,400));tick=t0;return{ctx:!!Snd.ctx,speed:Game.speed,n}});
  assert(v.ctx&&v.n>5&&v.speed==1,'la velocidad cambió: '+JSON.stringify(v));while(err.includes('a propósito'))err.splice(err.indexOf('a propósito'),1);assert.deepEqual(err,[]);
  await p.reload();await p.waitForTimeout(600);assert.equal(await p.evaluate(()=>save.hid),'arackar','no se guardó');assert.deepEqual(err,[]);console.log('OK',n);await c.close()}
 await b.close()})().catch(e=>{console.error(e);process.exit(1)});
