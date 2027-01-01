'use strict';
/* Programa de Windows: abre el juego, que viene completo adentro, en su propia ventana. Solo usa internet para buscar una versión nueva; para jugar en la misma Wi-Fi usa la red de la casa. */
const {app,BrowserWindow,session,protocol,net,ipcMain,powerSaveBlocker,Menu,screen}=require('electron');
const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url'),{spawn,spawnSync}=require('child_process'),crypto=require('crypto');
/* la misma dirección de src/programa.js y Juego.java */
const BAJADAS=process.env.MOCHA_BAJADAS||'https://raw.githubusercontent.com/fdoahch-glitch/dino-crasher/HEAD/descargas/';
/* La partida guardada depende de esta carpeta y de la dirección mocha://juego. No cambiarlas. */
app.setPath('userData',path.join(app.getPath('appData'),'MochaDinos'));
const LINUX=process.platform==='linux',ZIP=path.join(__dirname,'unzip');
const CASA='mocha://juego/',JUEGO_EMPAQUETADO=path.join(__dirname,'juego'),JUEGO=LINUX?path.join(app.getPath('userData'),'juego'):JUEGO_EMPAQUETADO,AJUSTES=path.join(app.getPath('userData'),'programa.json');
let aj={llena:true,libre:false,res:null};try{aj={...aj,...JSON.parse(fs.readFileSync(AJUSTES,'utf8'))}}catch(e){}
const guarda=()=>{try{fs.mkdirSync(path.dirname(AJUSTES),{recursive:true});fs.writeFileSync(AJUSTES,JSON.stringify(aj))}catch(e){}};
function preparaJuegoLinux(){
  if(!LINUX)return;
  fs.mkdirSync(path.dirname(JUEGO),{recursive:true});
  if(!fs.existsSync(path.join(JUEGO,'index.html')))fs.cpSync(JUEGO_EMPAQUETADO,JUEGO,{recursive:true});
}
function versionJuego(){try{return fs.readFileSync(path.join(JUEGO,'version.txt'),'utf8').trim()||app.getVersion()}catch(e){return app.getVersion()}}
protocol.registerSchemesAsPrivileged([{scheme:'mocha',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
app.commandLine.appendSwitch('force_high_performance_gpu');app.commandLine.appendSwitch('ignore-gpu-blocklist');app.commandLine.appendSwitch('disable-component-update');
if(aj.libre){app.commandLine.appendSwitch('disable-frame-rate-limit');app.commandLine.appendSwitch('disable-gpu-vsync')}
let v=null,nueva=null,bajado=null,pendienteLinux=null;
if(!app.requestSingleInstanceLock())app.quit();else{
  app.on('second-instance',()=>{if(v){if(v.isMinimized())v.restore();v.focus()}});
  app.whenReady().then(()=>{
    preparaJuegoLinux();
    protocol.handle('mocha',r=>{const u=new URL(r.url),f=path.normalize(path.join(JUEGO,decodeURIComponent(u.pathname)));if(u.host!='juego'||!f.startsWith(JUEGO+path.sep))return new Response('No existe',{status:404});return net.fetch(pathToFileURL(f).toString()).catch(()=>new Response('No existe',{status:404}))});
    session.defaultSession.setSpellCheckerEnabled(false);Menu.setApplicationMenu(null);powerSaveBlocker.start('prevent-display-sleep');ventana()});
  app.on('window-all-closed',()=>app.quit())}
function ventana(){
  const tam=LINUX&&aj.res&&Number.isInteger(aj.res.w)&&Number.isInteger(aj.res.h)?aj.res:{w:1280,h:720};
  v=new BrowserWindow({width:tam.w,height:tam.h,minWidth:640,minHeight:360,useContentSize:true,fullscreen:aj.llena,backgroundColor:'#1b1030',title:'Mocha Dinos',show:false,
    webPreferences:{preload:path.join(__dirname,'puente.js'),contextIsolation:true,sandbox:true,spellcheck:false,nodeIntegration:false,autoplayPolicy:'no-user-gesture-required',additionalArguments:['--mocha-version='+(LINUX?versionJuego():app.getVersion())]}});
  v.once('ready-to-show',()=>v.show());
  const w=v.webContents;w.setWindowOpenHandler(()=>({action:'deny'}));w.on('will-navigate',e=>e.preventDefault());w.session.setPermissionRequestHandler((_,p,ok)=>ok(p=='fullscreen'));
  w.on('before-input-event',(e,i)=>{if(i.type=='keyDown'&&!i.isAutoRepeat&&(i.key=='F11'||i.alt&&i.key=='Enter')){e.preventDefault();pantalla()}});
  w.on('did-start-loading',()=>red.fin());w.on('render-process-gone',(_,d)=>{if(d.reason!='clean-exit')w.reload()});
  v.loadURL(CASA+'index.html')}
function pantalla(){
  aj.llena=!v.isFullScreen();
  if(LINUX&&!aj.llena&&aj.res){
    const nativa=screen.getPrimaryDisplay().size;
    if(aj.res.w===nativa.width&&aj.res.h===nativa.height)aj.res={w:1280,h:720};
  }
  v.setFullScreen(aj.llena);
  if(LINUX&&!aj.llena&&aj.res){v.setContentSize(aj.res.w,aj.res.h);v.center()}
  guarda()
}
/* guarda y cierra; si algo se queda pegado, igual se cierra a los pocos segundos */
function sale(){red.fin();session.defaultSession.flushStorageData();setTimeout(()=>app.exit(0),4000);app.quit()}
ipcMain.on('pantalla',pantalla);ipcMain.on('salir',sale);
/* Resolución de ventana exclusiva de Linux. Solo ofrece tamaños que caben en el área útil del monitor. */
function listaResolucionesLinux(){
  const display=screen.getPrimaryDisplay(),area=display.workAreaSize,nativa=display.size,limiteH=Math.max(360,area.height-8);
  const candidatas=[[1280,720],[1366,768],[1600,900],[1920,1080],[2560,1440],[3840,2160]];
  const opciones=candidatas.filter(([w,h])=>(w<=area.width&&h<=limiteH)||(w===nativa.width&&h===nativa.height)).map(([w,h])=>({w,h,n:w===3840?'3840 × 2160 (4K)':`${w} × ${h}`}));
  if(!opciones.length)opciones.push({w:Math.max(640,Math.min(1280,area.width)),h:Math.max(360,Math.min(720,limiteH)),n:'Ajustada a pantalla'});
  return opciones;
}
function datosResolucionLinux(){
  const opciones=listaResolucionesLinux(),actual=v&&!v.isDestroyed()?v.getContentSize():[1280,720];
  let indice=opciones.findIndex(o=>o.w===actual[0]&&o.h===actual[1]);
  if(indice<0)indice=0;
  return{opciones,actual:{w:actual[0],h:actual[1],n:`${actual[0]} × ${actual[1]}`},indice};
}
function cambiaResolucionLinux(){
  if(!LINUX||!v||v.isDestroyed())return null;
  const d=datosResolucionLinux(),siguiente=d.opciones[(d.indice+1)%d.opciones.length];
  aj.res={w:siguiente.w,h:siguiente.h};const nativa=screen.getPrimaryDisplay().size;aj.llena=siguiente.w===nativa.width&&siguiente.h===nativa.height;guarda();
  if(v.isFullScreen()!==aj.llena)v.setFullScreen(aj.llena);
  if(!aj.llena){v.setContentSize(siguiente.w,siguiente.h);v.center()}
  return{opciones:d.opciones,actual:{w:siguiente.w,h:siguiente.h,n:siguiente.n},indice:d.opciones.findIndex(o=>o.w===siguiente.w&&o.h===siguiente.h)};
}
ipcMain.on('resolucion',e=>{e.returnValue=LINUX?datosResolucionLinux():null});
ipcMain.on('cambiaResolucion',e=>{e.returnValue=LINUX?cambiaResolucionLinux():null});
ipcMain.on('limite',(e,b)=>{const cambia=aj.libre!=!!b;aj.libre=!!b;if(cambia)guarda();e.returnValue=!!b&&!app.commandLine.hasSwitch('disable-gpu-vsync')});
/* ---------- jugar en la misma Wi-Fi ---------- */
const red=require('./red')(s=>{if(v&&!v.isDestroyed())v.webContents.send('red',s)});
ipcMain.on('red',(_,o)=>{if(o&&typeof o=='object')red.pide(o)});ipcMain.on('redDi',(_,c,m)=>red.di(c|0,m));app.on('will-quit',()=>red.fin());
/* ---------- actualizar ---------- */
ipcMain.handle('busca',async()=>{const r=await net.fetch(BAJADAS+'version.json',{cache:'no-store'});if(!r.ok)return{ok:false};nueva=await r.json();return{ok:true,d:{version:String(nueva.version),apk:String(nueva.apk)}}});
/* Linux: el AppImage es de solo lectura. Se actualiza el juego en userData y luego se relanza el propio AppImage. */
function validaZipLinux(archivo){
  const listado=spawnSync(ZIP,['-Z1',archivo],{encoding:'utf8',timeout:30000,maxBuffer:8*1024*1024});
  if(listado.error||listado.status!==0)throw new Error('No se encontró unzip o el paquete no es válido');
  const nombres=listado.stdout.split(/\r?\n/).filter(Boolean);
  if(!nombres.some(n=>n==='index.html')||!nombres.some(n=>n==='version.txt'))throw new Error('El paquete no contiene el juego completo');
  for(const n of nombres){const p=n.replace(/\\/g,'/');if(p.startsWith('/')||/^[A-Za-z]:/.test(p)||p.split('/').includes('..'))throw new Error('Ruta insegura dentro del paquete')}
}
ipcMain.handle('baja',async e=>{
  const a=nueva;
  if(LINUX){
    if(!a||!/^[\w.-]+\.zip$/.test(a.juego||'')||!/^[0-9a-f]{64}$/i.test(a.shaJuego||'')||!Number.isSafeInteger(Number(a.pesoJuego))||Number(a.pesoJuego)<1)throw new Error('No hay paquete Linux válido');
    const r=await net.fetch(BAJADAS+a.juego,{cache:'no-store'});if(!r.ok)throw new Error('No se pudo descargar el juego');
    const dir=fs.mkdtempSync(path.join(path.dirname(JUEGO),'.mocha-linux-')),f=path.join(dir,a.juego),h=crypto.createHash('sha256'),s=fs.createWriteStream(f);let n=0,p=-1;
    try{
      for await(const c of r.body){n+=c.length;h.update(c);if(!s.write(c))await new Promise(o=>s.once('drain',o));const q=Math.min(99,Math.floor(n/Number(a.pesoJuego)*100));if(q!==p){p=q;e.sender.send('avance',q)}}
      await new Promise((o,x)=>{s.on('error',x);s.end(o)});
      if(n!==Number(a.pesoJuego)||h.digest('hex')!==String(a.shaJuego).toLowerCase())throw new Error('El paquete descargado no coincide con su huella');
      validaZipLinux(f);
      const stage=path.join(dir,'juego-nuevo'),unzip=spawnSync(ZIP,['-q',f,'-d',stage],{encoding:'utf8',timeout:120000});
      if(unzip.error||unzip.status!==0)throw new Error('No se pudo extraer la actualización');
      if(!fs.existsSync(path.join(stage,'index.html'))||fs.readFileSync(path.join(stage,'version.txt'),'utf8').trim()!==String(a.version))throw new Error('La versión descargada no coincide');
      if(pendienteLinux)fs.rmSync(path.dirname(pendienteLinux),{recursive:true,force:true});
      pendienteLinux=stage;bajado=f;return true;
    }catch(err){fs.rmSync(dir,{recursive:true,force:true});throw err}
  }
  if(!a||!/^[\w.-]+\.exe$/.test(a.exe)||!/^[0-9a-f]{64}$/.test(a.sha256))throw new Error('Sin actualizador');
  const r=await net.fetch(BAJADAS+a.exe,{cache:'no-store'});if(!r.ok)throw new Error('No se pudo bajar');const f=path.join(fs.mkdtempSync(path.join(app.getPath('temp'),'mocha-')),a.exe),h=crypto.createHash('sha256'),s=fs.createWriteStream(f);let n=0,p=-1;
  for await(const c of r.body){n+=c.length;h.update(c);if(!s.write(c))await new Promise(o=>s.once('drain',o));const q=Math.min(99,Math.floor(n/a.peso*100));if(q!=p){p=q;e.sender.send('avance',q)}}
  await new Promise((o,x)=>{s.on('error',x);s.end(o)});if(h.digest('hex')!=a.sha256){fs.rmSync(f,{force:true});throw new Error('Archivo dañado')}bajado=f;return true
});
ipcMain.on('instala',()=>{
  if(LINUX){if(!pendienteLinux)return;try{const anterior=JUEGO+'.anterior',temporal=path.dirname(pendienteLinux);fs.rmSync(anterior,{recursive:true,force:true});if(fs.existsSync(JUEGO))fs.renameSync(JUEGO,anterior);try{fs.renameSync(pendienteLinux,JUEGO)}catch(err){if(fs.existsSync(anterior))fs.renameSync(anterior,JUEGO);throw err}fs.rmSync(anterior,{recursive:true,force:true});fs.rmSync(temporal,{recursive:true,force:true});pendienteLinux=null;const imagen=process.env.APPIMAGE;if(imagen)spawn(imagen,[],{detached:true,stdio:'ignore',env:process.env}).unref();else app.relaunch();app.exit(0)}catch(err){console.error('No se pudo instalar Mocha Dinos:',err);return}return}
  if(!bajado)return;spawn(bajado,['/S','/abrir'],{detached:true,stdio:'ignore'}).unref();app.quit()
});
