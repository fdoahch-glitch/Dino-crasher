'use strict';
/* Entrada: táctil, teclado y hasta 4 mandos. Cada jugador lee un "pad" con la misma forma. */
const mkPad=()=>({x:0,y:0,L:0,H:0,J:0,S:0,M:0,I:0,N:0,P:0,q:[],on:false});
const pads=[mkPad(),mkPad(),mkPad(),mkPad()];
const KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'d',Space:'J',KeyJ:'L',KeyK:'H',KeyL:'S',KeyI:'M',KeyU:'I',KeyO:'N',Enter:'P',Escape:'P'};
const held={};let hasTouch=false,lastIn='key',nav=null;
const press=(p,k)=>{p[k]=1;p.q.push(k);if(p.q.length>4)p.q.shift()};
addEventListener('keydown',e=>{const k=KM[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();if(e.repeat)return;Snd.init();lastIn='key';held[k]=1;if(k.length==1&&k>='A'&&k<='Z')press(pads[0],k);const n={l:'l',r:'r',u:'u',d:'d',J:'ok',L:'ok',P:e.code=='Escape'?'back':'ok',H:'back'}[k];if(n)nav=n});
addEventListener('keyup',e=>{const k=KM[e.code];if(!k)return;held[k]=0;if(k.length==1&&k>='A'&&k<='Z')pads[0][k]=0});
addEventListener('blur',()=>{for(const k in held)held[k]=0;for(const p of pads)for(const k of'LHJSMINP')p[k]=0;touch.clear()});
/* punteros convertidos al sistema del juego, también cuando la pantalla está girada */
const ptr={x:0,y:0,down:false,hit:false,up:false,drag:0};const touch=new Map();let toGame=(x,y)=>[x,y];
const TB=()=>{const r=46,R=W-62,b=H-62;return{L:[R-104,b-4,r],H:[R-6,b-46,r],J:[R-196,b-24,r-4],S:[R-22,b-150,r-8],M:[R-122,b-108,r-6],I:[R-214,b-122,r-12],N:[R-278,b-92,22]}};
const STK={x:118,y:H-112,r:72};
function pDown(e){Snd.init();const[x,y]=toGame(e.clientX,e.clientY);ptr.x=x;ptr.y=y;ptr.down=ptr.hit=true;ptr.sx=x;ptr.sy=y;ptr.drag=0;if(e.pointerType!='mouse')hasTouch=true;lastIn=e.pointerType=='mouse'?'mouse':'touch';
  if((Game.mode=='play'&&!Game.paused)||(Game.mode=='mini'&&MINI.k=='voley'&&!MINI.end)){let k=null,bd=1e9;if(showTouch()&&Game.mode=='play'&&x>W-96&&y<86)k='P';if(showTouch()&&!k){for(const[n,q]of Object.entries(TB())){const d=Math.hypot(x-q[0],y-q[1]);if(d<q[2]+14&&d<bd){bd=d;k=n}}if(!k&&x<W*.42&&y>H*.3)k='stick'}
    if(k){touch.set(e.pointerId,{k,x,y});if(k!='stick')press(pads[0],k);if(Game.mode=='play'||k!='P')ptr.hit=Game.mode=='mini'?ptr.hit:false}}}
function pMove(e){const[x,y]=toGame(e.clientX,e.clientY);const t=touch.get(e.pointerId);if(t){t.x=x;t.y=y;return}if(ptr.down)ptr.drag+=Math.abs(x-ptr.x)+Math.abs(y-ptr.y);ptr.dx=(ptr.dx||0)+(ptr.down?x-ptr.x:0);ptr.x=x;ptr.y=y}
function pUp(e){const t=touch.get(e.pointerId);if(t){if(t.k!='stick')pads[0][t.k]=0;touch.delete(e.pointerId)}if(ptr.down)ptr.up=true;ptr.down=false}
const showTouch=()=>hasTouch||matchMedia('(pointer:coarse)').matches;
const gpPrev=[];
function readInput(){
  const p=pads[0];let x=(held.r|0)-(held.l|0),y=(held.d|0)-(held.u|0);
  for(const t of touch.values())if(t.k=='stick'){let a=(t.x-STK.x)/50,b=(t.y-STK.y)/50;const l=Math.hypot(a,b);if(l>1){a/=l;b/=l}if(Math.abs(a)>.2)x=a;if(Math.abs(b)>.25)y=b;STK.kx=a;STK.ky=b}
  if(![...touch.values()].some(t=>t.k=='stick'))STK.kx=STK.ky=0;
  p.x=x;p.y=y;p.on=true;
  let gs=[];try{gs=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean)}catch(e){}
  const of=Game.n>gs.length?1:0;gs.slice(0,4-of).forEach((g,j0)=>{const i=j0+of,q=pads[i],b=n=>g.buttons[n]&&(g.buttons[n].pressed||g.buttons[n].value>.4)?1:0,pr=gpPrev[i]||{};q.on=true;
    const ax=Math.abs(g.axes[0])>.25?g.axes[0]:b(15)-b(14),ay=Math.abs(g.axes[1])>.25?g.axes[1]:b(13)-b(12);if(ax||i)q.x=ax;if(ay||i)q.y=ay;
    const m={J:b(0),I:b(1),L:b(2),H:b(3),S:b(6),M:b(7),N:b(4)|b(5),P:b(9)};for(const k in m){if(m[k]&&!pr[k]){press(q,k);lastIn='pad';Snd.init()}if(!m[k]&&pr[k])q[k]=0}
    const nv=[ax<-.5,ax>.5,ay<-.5,ay>.5];['l','r','u','d'].forEach((n,j)=>{if(nv[j]&&!(pr.nv||[])[j])nav=n});if(m.J&&!pr.J)nav='ok';if(m.I&&!pr.I)nav='back';m.nv=nv;gpPrev[i]=m});
  return gs.length;
}
