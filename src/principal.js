'use strict';
/* Arranque, pantalla siempre horizontal y bucle principal. */
const cv=document.getElementById('juego'),CX=cv.getContext('2d',{alpha:false});let DT=1/60,nvPlay=null,scl=1,rot=false,qual=1;
function resize(){const vw=innerWidth,vh=innerHeight;rot=vh>vw*1.02;const gw=rot?vh:vw,gh=rot?vw:vh;W=Math.round(clamp(600*gw/gh,900,1400));scl=Math.min(gw/W,gh/H);const q=Math.min(1.6,scl*(devicePixelRatio||1))*qual,ch=Math.abs(q-PX)>.02;PX=q;cv.width=Math.round(W*q);cv.height=Math.round(H*q);cv.style.width=W*scl+'px';cv.style.height=H*scl+'px';cv.style.transform='translate(-50%,-50%)'+(rot?' rotate(90deg)':'');
 const r=()=>[innerWidth/2,innerHeight/2];toGame=(x,y)=>{const[a,b]=r(),dx=x-a,dy=y-b;return rot?[dy/scl+W/2,-dx/scl+H/2]:[dx/scl+W/2,dy/scl+H/2]};scBg=null;if(Game.mode=='play'&&g){SPR.clear();buildBg(g.S.th)}}
let tResize=0;addEventListener('resize',()=>{clearTimeout(tResize);tResize=setTimeout(resize,120)});
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}pDown(e)});cv.addEventListener('pointermove',e=>{const y=ptr.y;pMove(e);ptr.dy=(ptr.dy||0)+(ptr.down?ptr.y-y:0)});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,pUp);cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('wheel',e=>{UI.wh=(UI.wh||0)+e.deltaY+e.deltaX},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(Game.mode=='play')Game.paused=true;store();Snd.ctx&&Snd.ctx.suspend&&Snd.ctx.suspend()}else Snd.ctx&&Snd.ctx.resume&&Snd.ctx.resume()});
function tick(dt){DT=dt;time+=dt;UI.t+=dt;UI.pads=readInput();nvPlay=nav;const X=CX;X.setTransform(PX,0,0,PX,0,0);X.lineJoin='round';X.lineCap='round';
 if(Game.mode=='play'){const ps=pads.some(p=>{const i=p.q.indexOf('P');if(i>=0){p.q.splice(i,1);return true}return false});if(ps&&!Game.paused&&!g.won&&!g.over){Game.paused=true;nav=null;pads.forEach(p=>p.q.length=0)}
  if(Game.pag&&!Game.paused){nav=null;uiBegin();UI.foc=null;if(Game.pag.t<.5||Game.pag.t>Game.pag.dur-.46)drawWorld(X);drawPagina(X)}
  else if(!Game.paused){nav=null;uiBegin();UI.foc=null;let n=Game.speed;while(n-->0&&Game.mode=='play')stepWorld(1/60);if(Game.mode=='play'){drawWorld(X);TXR=1;try{g.ent?drawEntrada(X):drawHud(X)}finally{TXR=0}drawBanner(X);drawCine(X)}}
  else{uiBegin();drawWorld(X);drawPause(X);for(const p of pads)p.q.length=0}}
 else if(Game.mode=='mini'){uiBegin();if(!MINI.end){UI.ok=null;UI.foc=null}MINI.frame(X,dt)}
 else{uiBegin();SCR[UI.scr](X);drawBanner(X);for(const p of pads)p.q.length=0}
 uiEnd();ptr.dy=0;UI.wh=0}
let last=0,acc=0,slow=0,frames=0;
function loop(t){requestAnimationFrame(loop);if(Game.hold)return;const d=Math.min(.1,(t-last)/1000||0);last=t;acc+=d;if(acc<1/60-.002)return;let k=0;const n=Math.min(3,Math.max(1,Math.floor((acc+.002)*60)));acc=Math.max(0,Math.min(acc-n/60,.02));// la velocidad vuelve siempre a su valor, aunque un cuadro falle: si no, el juego quedaba acelerado
 const sp=Game.speed;if(Game.mode=='play'&&!Game.paused)Game.speed=sp*n;try{tick(1/60*(Game.mode=='play'?1:n))}finally{Game.speed=sp}
 // si el teléfono no alcanza, baja la nitidez una o dos veces
 if(Game.mode=='play'&&!document.hidden){slow+=d>.027?1:0;if(++frames>=150){if(slow>95&&qual>.6){qual*=.8;resize()}slow=frames=0}}}
loadSave();resize();
Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load('700 20px "Baloo 2"')]).catch(()=>{}).then(()=>{const c0=document.getElementById('carga');if(c0)c0.remove();if(!Game.manual)requestAnimationFrame(loop)});
