/* Prueba de «Jugar en Wi-Fi»: varios juegos abiertos a la vez que se encuentran y pelean juntos por la red de verdad (pc/red.js).
   Uso: node tests/red.js   (FOTO=carpeta/ guarda capturas) */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert'),Red=require('../pc/red.js');
const url='file://'+path.resolve(__dirname,'../index.html'),esp=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch(),err=[];
 const abre=async(nom,vp,d,ver='2.99.0')=>{const c=await b.newContext({viewport:vp}),p=await c.newPage();p.on('pageerror',e=>err.push(nom+': '+e.stack.slice(0,500)));p.on('console',m=>{if(m.type()=='error')err.push(nom+': '+m.text().slice(0,500))});
  let q='',va=0;const n=Red(s=>{q+=s;if(!va){va=1;setTimeout(()=>{va=0;const s=q;q='';p.evaluate(s=>{window.LLEGO+=s},s).catch(()=>{})},4)}});let kb=0;
  await p.exposeFunction('redPide',o=>n.pide(JSON.parse(o)));await p.exposeFunction('redManda',(c,m)=>{kb+=m.length;n.di(c,m)});
  await p.addInitScript(([d,nom,ver])=>{window.LLEGO='';window.MochaPC={version:ver,red:o=>redPide(o),redDi:(c,m)=>redManda(c,m),redLee:()=>{const s=LLEGO;LLEGO='';return s},limite:()=>false,abre(){},pantalla(){},salir(){}};
   if(!localStorage.getItem('mocha-dinos-1'))localStorage.setItem('mocha-dinos-1',JSON.stringify({v:1,tramos:1,seen:1,hid:d.h,chars:d.c,red:{u:nom+nom+nom,n:nom,s:[]},opt:{snd:0,mus:0,shake:1,dif:1,cal:0,fps:1,vib:0,vfps:0,tec:{},man:{}}}))},[d,nom,ver]);
  await p.goto(url);await p.waitForFunction(()=>typeof Game!='undefined'&&save&&!document.getElementById('carga'));return{p,n,nom,e:(f,a)=>p.evaluate(f,a),kb:()=>{const k=kb;kb=0;return k},ok:(f,a,t=9000)=>p.waitForFunction(f,a,{timeout:t}).catch(()=>{throw new Error(nom+' no llegó a: '+f+' '+err.join('\n'))}),foto:async s=>{if(process.env.FOTO)await p.screenshot({path:process.env.FOTO+nom+'-'+s+'.jpg',type:'jpeg',quality:85})}}};
 const cd=(lv,pr,w='delgada')=>({lv,xp:3,pts:0,at:{F:2+lv,M:2,D:2,A:2},w,pet:null,oro:10,it:{pocion:1,bomba:1,completo:1},pr,pt:0}),toca=(q,id)=>q.e(id=>{const e=UI.list.find(e=>e.id==id);if(!e)throw new Error('falta el botón '+id+' en '+UI.scr+' '+Game.mode+': '+UI.list.map(e=>e.id));ptr.x=e.x+e.w/2;ptr.y=e.y+e.h/2;ptr.up=true;ptr.moved=false;ptr.drag=0},id).then(()=>esp(150));
 const A=await abre('Ana',{width:712,height:320},{h:'chile',c:{chile:cd(20,6)}}),B=await abre('Beto',{width:712,height:400},{h:'chile',c:{chile:cd(6,4)}});
 // crear sala, verla y entrar sin código
 await toca(A,'lan');await toca(B,'lan');await A.foto('lan');await toca(A,'crear');await B.ok(()=>RED.vistas.size==1);await B.foto('lan');await toca(B,'v0');await B.ok(()=>RED.est=='dentro'&&RED.jug.length==2);await A.ok(()=>RED.jug.length==2);
 // sala nueva: se parte en la etapa que todos ya abrieron; no se puede pasar más allá
 assert.deepEqual(await A.e(()=>[RED.sala.pr,RED.sala.et]),[4,4]);await esp(300);await A.foto('sala');await B.foto('sala');assert(await A.e(()=>UI.list.find(e=>e.id=='er').off),'dejó elegir una etapa cerrada');
 // cada uno con su propio nivel, aunque usen el mismo dino
 await toca(A,'ok');await B.ok(()=>Game.mode=='play'&&g&&g.ps.length==2);assert.deepEqual(await A.e(()=>g.ps.map(p=>[p.hid,p.cd.lv,p.nm])),[['chile',20,'Ana'],['chile',6,'Beto']]);assert.equal(await B.e(()=>yo().nm),'Beto');assert.equal(await B.e(()=>W),await A.e(()=>W));
 // el invitado se mueve y pega con sus botones
 await esp(1500);const x0=await A.e(()=>g.ps[1].x);await B.e(()=>{held.r=1});await esp(900);await B.e(()=>{held.r=0;press(pads[0],'L')});await A.ok(x0=>g.ps[1].x>x0+100,x0);await esp(250);
 const dif=await Promise.all([A,B].map(q=>q.e(()=>[g.ps[1].x,g.ps[0].x,g.cam])));for(let i=0;i<3;i++)assert(Math.abs(dif[0][i]-dif[1][i])<60,'no coincide: '+JSON.stringify(dif));
 A.kb();await esp(3000);console.log('KB por segundo hacia cada invitado:',(A.kb()/3000).toFixed(1));await A.foto('pelea');await B.foto('pelea');
 // pausa: la pone uno y vale para todos; cualquiera sigue
 await B.e(()=>{Game.paused=true});await A.ok(()=>Game.paused&&RED.quien=='Beto');await A.e(()=>{Game.paused=false});await B.ok(()=>!Game.paused);
 // alguien nuevo pide entrar a la sala en curso: Beto lo acepta y entra a la misma pelea con su nivel 1
 const C=await abre('Caro',{width:712,height:320},{h:'stego',c:{}});await toca(C,'lan');await C.ok(()=>RED.vistas.size==1);await toca(C,'v0');await C.ok(()=>RED.est=='espera');await C.foto('espera');await B.ok(()=>RED.pide.length==1&&UI.list.some(e=>e.id=='pi_si'));await B.foto('pide');await toca(B,'pi_si');
 await C.ok(()=>Game.mode=='play'&&g.ps.length==3);assert.deepEqual(await C.e(()=>[yo().hid,yo().cd.lv,yo().p&&1,g.S.i]),['stego',1,1,4]);await esp(1200);await C.foto('pelea');
 // un cuarto al que no aceptan
 const D=await abre('Dani',{width:712,height:320},{h:'ataca',c:{}});await toca(D,'lan');await D.ok(()=>RED.vistas.size==1);await toca(D,'v0');await A.ok(()=>RED.pide.length==1);await toca(A,'pi_no');await D.ok(()=>UI.scr=='lan'&&!RED.rol);assert.equal(await A.e(()=>RED.jug.length),3);
 // se corta la conexión de Beto y vuelve solo
 await A.e(()=>RED.net({o:'echa',c:RED.jug.find(j=>j.n=='Beto').c}));await A.ok(()=>RED.jug.length==2);await A.ok(()=>RED.jug.length==3&&g.ps.length==3);await B.ok(()=>Game.mode=='play'&&!RED.vuelve&&yo().nm=='Beto');
 // la página del Libro espera a todos y cualquiera la da vuelta: aquí la toca Beto
 await A.e(()=>pagina(g.parte+1));for(const q of[A,B,C])await q.ok(()=>Game.pag&&UI.list.some(e=>e.id=='sigue'));await esp(4500);for(const q of[A,B,C])assert(await q.e(()=>!!Game.pag),'la página no esperó en la sala');await toca(B,'sigue');for(const q of[A,B,C])await q.ok(()=>!Game.pag&&g.parte==1);
 // termina la etapa: cada uno guarda lo suyo y nadie salta etapas
 await A.e(()=>{for(const p of g.ps)gainXP(p,4000);g.later(.1,win)});for(const q of[A,B,C])await q.ok(()=>UI.scr=='res',0,15000);await B.foto('res');
 assert.deepEqual(await A.e(()=>[save.chars.chile.pr,RED.sala.pr,RED.sala.et]),[6,5,5]);assert.equal(await B.e(()=>save.chars.chile.pr),5);assert.equal(await C.e(()=>save.chars.stego.pr),0);const nv=await Promise.all([A,B,C].map(q=>q.e(()=>save.chars[save.hid].lv)));assert(nv[0]>=20&&nv[1]>6&&nv[2]>1,'niveles '+nv);
 for(const q of[B,A])for(let i=0;i<40&&await q.e(()=>UI.scr!='sala');i++)await toca(q,await q.e(()=>UI.scr=='story'?(UI.list.find(e=>e.id=='skip')||UI.list[0]).id:'ok')).catch(()=>esp(100));await A.ok(()=>UI.scr=='sala');await B.ok(()=>UI.scr=='sala');
 // se cierra todo; otro día Beto recupera la sala y Caro entra directo. Dani todavía tiene que pedir permiso
 await toca(A,'back');await B.ok(()=>!RED.rol);await C.ok(()=>!RED.rol);const R=await B.e(()=>save.red.s[0]);assert.deepEqual([R.pr,R.et,R.mi.map(q=>q.n)],[5,5,['Ana','Beto','Caro']]);
 await B.p.reload();await B.ok(()=>typeof RED!='undefined'&&save&&!document.getElementById('carga'));await toca(B,'lan');await B.foto('recupera');await toca(B,'recu');await C.ok(()=>[...RED.vistas.values()].some(v=>v.n=='Beto'&&v.m.includes(RED.mi().u)));await esp(300);await toca(C,'v0');await C.ok(()=>RED.est=='dentro');assert.deepEqual(await B.e(()=>[RED.sala.et,RED.jug.length]),[5,2]);
 await D.ok(()=>[...RED.vistas.values()].some(v=>v.n=='Beto'));await toca(D,'v0');await D.ok(()=>RED.est=='espera');await C.ok(()=>UI.list.some(e=>e.id=='pi_si'));await C.foto('solicitud');await toca(C,'pi_si');await D.ok(()=>RED.est=='dentro'&&UI.scr=='sala');
 // perder: todos vuelven a la sala y siguen desde la misma parte
 await toca(B,'ok');await C.ok(()=>Game.mode=='play');await D.ok(()=>Game.mode=='play');await B.e(()=>{RED.sala.ck={i:5,n:2};for(const p of g.ps){p.hp=0;p.st='dead'}});await C.ok(()=>UI.scr=='lose',0,15000);await toca(C,'ok');await toca(B,'ok');await B.ok(()=>UI.scr=='sala'&&RED.parte()==2);
 // otra versión del juego: se avisa y no entra
 const E=await abre('Eli',{width:712,height:320},{h:'chile',c:{}},'2.50.0');await toca(E,'lan');await E.ok(()=>RED.vistas.size>0);await E.foto('version');assert(await E.e(()=>UI.list.find(e=>e.id=='v0').off));
 assert.deepEqual(err,[]);console.log('OK red');for(const q of[A,B,C,D,E])q.n.fin();await b.close();process.exit(0)})().catch(e=>{console.error(e.message||e);process.exit(1)});
