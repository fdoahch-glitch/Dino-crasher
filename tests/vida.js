/* Prueba corta de aldeanos y animales: reacciones, venganzas y regalos. Uso: node tests/vida.js */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:900,height:415},deviceScaleFactor:1})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
 const r=await p.evaluate(()=>{Game.hold=1;const T=tick;tick=()=>{};Snd.init();const out={};
  const sola=()=>{Game.hid='ataca';charData('ataca').ck=null;Game.go(STAGES[1],false,0);g.ev=[];g.tips=null;g.props=[];const q=g.ps[0];q.x=300;q.z=60;return q};
  const corre=(s,f)=>{for(let i=0;i<s*60;i++){Snd.last={};T(1/60);if(f&&f())return true}return false};
  // aldeano: queja, aviso y cada una de las cuatro respuestas
  for(const[i,k]of['chancla','panza','llanto','perro'].entries()){const q=sola(),a=aldeano(rng(3+i),360,22,1);a.ven=(i+3)%4;g.props.push(a);const v=[];for(let n=0;n<3;n++){golpeVecino(a,q,{});v.push(a.dice&&a.dice[0]);if(n<2)corre(.4)}q.hp=5;const caido=corre(4,()=>k=='llanto'?g.pick.length>0:q.st=='fly');out[k]={v:v.every(Boolean),reacciona:caido,vivo:q.hp>=1&&q.st!='dead'}}
  // en plena pelea no se enoja
  {const q=sola(),a=aldeano(rng(2),360,22,1);g.props.push(a);mkFoe('raptor',420,60);for(let n=0;n<4;n++)golpeVecino(a,q,{});out.pelea=!a.eno&&!a.pk}
  // animales: se asustan si corres y se hacen amigos si te quedas quieto al lado
  out.bichos={};for(const k in BICHOS){let q=sola(),a=bicho(k,420,60);a.es=99;g.props.push(a);q.running=1;q.vx=500;stepBicho(a,1/60);const susto=a.s=='huye'&&a.vy<0;q=sola();a=bicho(k,350,60);a.es=99;g.props.push(a);const amigo=corre(3,()=>a.s=='amigo');corre(.3);out.bichos[k]={susto,amigo,don:q.don?q.don.k:null,premios:g.pick.length}}
  out.todos=Object.keys(save.bich).length;
  {const q=sola();q.don={k:'vidas',b:'gato',t:9,m:9};q.hp=1;q.inv=0;hurtP(q,500,{x:400});out.siete=q.hp>1&&q.st!='dead'&&!q.don}
  {const q=sola(),e=mkFoe('raptor',420,60);e.hp=e.max=9999;const a=bicho('gato',350,60);g.props.push(a);asusta(a,300);corre(.6);out.cara=e.hp<9999}
  {const q=sola(),a=bicho('gallina',420,60);g.props.push(a);for(let n=0;n<4;n++){golpeBicho(a,q);corre(.1)}corre(.8);out.estampida=g.shots.filter(s=>s.k=='gallinaza').length}
  {const q=sola(),n={k:'npc',id:'guanaco',N:NPCS.guanaco,x:380,z:22,y:0,vy:0,ouch:0,hit:1};g.props.push(n);golpeVecino(n,q,{});out.escupo=corre(1,()=>q.st=='hurt')}
  {const q=sola();g.props.push({k:'arbusto',x:350,z:28,hp:2,hit:1,gato:1});q.vx=200;stepVida(1/60);out.arbusto=g.props.some(o=>o.b=='gato')}
  tick=T;return out});
 console.log(JSON.stringify(r));for(const k of['chancla','panza','llanto','perro'])assert(r[k].v&&r[k].reacciona&&r[k].vivo,'aldeano '+k);for(const k in r.bichos)assert(r.bichos[k].susto&&r.bichos[k].amigo,'animal '+k);assert(r.pelea&&r.todos==6&&r.siete&&r.cara&&r.estampida>2&&r.escupo&&r.arbusto);assert.deepEqual(err,[]);console.log('OK vida');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
