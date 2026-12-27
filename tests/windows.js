/* Instala el juego en Windows, lo abre, lo revisa por dentro, lo reinstala encima y lo desinstala. Uso: node tests/windows.js instalador.exe */
const {spawnSync,spawn}=require('child_process'),fs=require('fs'),path=require('path'),assert=require('assert');
const I=process.argv[2],D=path.join(process.env.LOCALAPPDATA,'Programs','MochaDinos'),X=path.join(D,'MochaDinos.exe'),es=ms=>new Promise(r=>setTimeout(r,ms));
const instala=()=>{const r=spawnSync(I,['/S'],{timeout:240000});assert.equal(r.status,0,'instalador: '+r.status);assert(fs.existsSync(X))};
async function abre(f){const p=spawn(X,['--remote-debugging-port=9333'],{stdio:'ignore'});let t;for(let i=0;i<60&&!t;i++){await es(1000);try{t=(await(await fetch('http://127.0.0.1:9333/json')).json()).find(t=>t.url.startsWith('mocha://'))}catch(e){}}
  assert(t,'la ventana no abrió');const w=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>w.onopen=r);let n=0;const P=new Map();w.onmessage=m=>{const d=JSON.parse(m.data);P.get(d.id)?.(d)};
  const pide=(method,params)=>new Promise(r=>{P.set(++n,r);w.send(JSON.stringify({id:n,method,params}))}),js=async e=>{const r=(await pide('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result;if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception.description);return r.result.value};
  await es(4000);const v=await f(js,pide);const fin=new Promise(r=>p.on('exit',r));js('store();PC.salir()').catch(()=>{});await Promise.race([fin,es(15000).then(()=>{throw new Error('no se cerró')})]);return v}
(async()=>{instala();
 const a=await abre(async(js,pide)=>{const r=await js(`({v:VERSION,app:APP,cv:[cv.width,cv.height],cal:nomCal(),dpr:devicePixelRatio})`);r.act=await js(`actualiza().then(()=>ACT.e)`);await js(`save.hid='ataca';store();Game.go(STAGES[0],false,1);g.ps[0].inv=99;held.r=1`);await es(3000);r.x=await js('g.ps[0].x');await js('held.r=0');const s=await pide('Page.captureScreenshot',{format:'jpeg',quality:80});fs.writeFileSync('windows.jpg',Buffer.from(s.result.data,'base64'));return r});
 assert.equal(a.app,'pc');assert(a.x>400,'el dino no avanzó');instala();
 const b=await abre(js=>js('save.hid'));assert.equal(b,'ataca','se perdió la partida al actualizar');
 spawnSync(path.join(D,'Desinstalar.exe'),['/S','_?='+D],{timeout:60000});assert(!fs.existsSync(X),'no se desinstaló');assert(fs.existsSync(path.join(process.env.APPDATA,'MochaDinos')),'se borró la partida');
 console.log('::notice::OK Windows '+JSON.stringify(a))})().catch(e=>{console.log('::error::'+String(e.stack).replace(/\n/g,' | '));process.exit(1)});
