/* Prueba de los botones táctiles: la vista se corre para que no tapen la pelea, no cambia el juego y el botón se aclara si alguien queda debajo.
   Uso: node tests/camara.js [carpeta/ para fotos] */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch(),err=[],foto=process.argv[2];
 const abre=async tac=>{const p=await(await b.newContext({viewport:{width:1202,height:540},hasTouch:tac})).newPage();p.on('pageerror',e=>err.push(e.stack.slice(0,300)));await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
  await p.evaluate(tac=>{Game.hold=1;hasTouch=tac;save.opt.cal=1;resize();Game.hid='stego';const d=charData('stego');d.lv=30;d.pr=36;
   window.T={};T.arma=(i,n)=>{Game.go(STAGES[i],false,n);g.tips=[];VX=vxM=0};T.pon=(x,fs)=>{g.ev=[];g.props=[];g.foes=[];g.lock=g.cam;const q=g.ps[0];q.x=g.cam+x;q.z=100;for(const[fx,z]of fs){const e=mkFoe('raptor',g.cam+fx,z);e.cd=99}};
   T.quieto=n=>{const c0=g.cam;for(let i=0;i<n;i++)tick(1/60,0);return[VX,g.cam-c0]}},tac);return p};
 const t=await abre(true),r=await t.evaluate(()=>{T.arma(1,0);for(let i=0;i<150;i++)tick(1/60,1);T.pon(W-250,[[W-135,150],[W-45,60],[W-395,135]]);const a=T.quieto(200),bl=TB().J[0]-TB().J[2],der=Math.max(...g.foes.concat(g.ps).map(o=>o.x))-g.cam-VX;
  T.pon(300,[[420,100],[200,150]]);const c=T.quieto(200);T.pon(W-250,[[60,100],[W-120,150]]);const d=T.quieto(200),cl=Object.values(CLARO).some(v=>v<.5),firme=CLARO.N!==undefined;T.pon(300,[]);T.quieto(200);return{a,bl,der,c,d,cl,fin:Object.entries(CLARO).filter(([k,v])=>k!='palo'&&v<.97)}});
 assert(r.a[0]>200&&r.a[1]==0,'la vista se corre y la pelea no');assert(r.der<r.bl,'nadie bajo los botones '+r.der+' '+r.bl);assert(r.c[0]<1,'en el centro no se corre');assert(r.d[0]<60,'no esconde a nadie por la izquierda');assert(r.cl,'se aclara');assert.equal(r.fin.length,0,'vuelve a estar firme');
 // balsa, escenario gigante y jefes: lo que va pegado a la zona sigue bajo los pies
 for(const[n,sp]of[['balsa','B'],['gigante','J'],['corre','R']]){const q=await t.evaluate(sp=>{for(let i=2;i<36;i++)for(let n=0;n<nPartes(i);n++){Game.go(STAGES[i],false,n);if(sp=='J'?g.plat:sp=='B'?g.raft&&!g.plat:g.auto=='run'){VX=vxM=0;T.pon((g.maxX||W)-120,[[(g.maxX||W)-220,90]]);const v=T.quieto(200);return[i,n,v[0]|0]}}},sp);assert(q,n);console.log(n,...q);if(foto)await t.screenshot({path:foto+n+'.jpg',type:'jpeg'})}
 for(const id of['mosasaurio','volcan','golemambar']){const v=await t.evaluate(id=>{T.arma(10,0);g.ev=[];g.foes=[];g.props=[];spawnBoss(id);for(let i=0;i<1500;i++){const q=g.ps[0];q.hp=q.s.hp;q.inv=1;tick(1/60,1);if(!g.ent&&i>900&&!g.foes.some(e=>e.hid))break}g.ps[0].x=g.cam+W*.55;return T.quieto(150)[0]|0},id);console.log(id,v);if(foto)await t.screenshot({path:foto+id+'.jpg',type:'jpeg'})}
 const pc=await abre(false);assert.equal(await pc.evaluate(()=>{T.arma(1,0);T.pon(W-100,[[W-60,100]]);return T.quieto(100)[0]}),0,'en PC no cambia nada');
 assert.deepEqual(err,[]);console.log('OK camara');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
