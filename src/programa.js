'use strict';
/* Lo que cambia entre la página web, la app de Android y el programa de Windows: versión, actualizar, pantalla y salir. */
const PC=window.MochaPC||null,DROID=window.MochaAndroid||null,APP=PC?'pc':DROID?'android':null;
/* dónde están la última versión y su version.json; la misma dirección va en Juego.java y en pc/principal.js */
const BAJADAS='https://raw.githubusercontent.com/fdoahch-glitch/dino-crasher/HEAD/descargas/';
const VERSION=PC?PC.version.replace(/\.0$/,''):DROID?DROID.version():'';
/* ---------- actualizar ---------- */
/* Un solo toque: busca, baja e instala. e: quieto, busca, aldia, baja, lista o falla */
const ACT={e:'quieto',v:'',p:0};
const masNueva=(a,b)=>{const n=s=>(s||'').replace(/^v/,'').split('.').map(Number),x=n(a),y=n(b);for(let i=0;i<3;i++)if((x[i]||0)!=(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
const nomAct=()=>({quieto:'Actualizar',busca:'Buscando…',aldia:'Tienes la última',baja:'Bajando '+ACT.p+' %',lista:PC?'Instalar y abrir':'Instalar',falla:'Reintentar'})[ACT.e];
const espera=ms=>new Promise(r=>setTimeout(r,ms));
/* la app de Android baja por su cuenta y el juego le pregunta cómo va */
async function bajaDroid(d){DROID.baja(String(d.apk),String(d.pesoApk),String(d.shaApk));for(;;){await espera(150);const[e,p]=DROID.bajada().split(' ');if(e=='lista')return;if(e!='baja')throw new Error(e);ACT.p=+p}}
const instala=()=>{store();(PC||DROID).instala()};
async function actualiza(){
  if(ACT.e=='busca'||ACT.e=='baja')return;
  if(ACT.e=='lista')return instala();
  ACT.e='busca';let d;
  try{const r=PC?await PC.busca():await fetch(BAJADAS+'version.json',{cache:'no-store'}).then(async r=>({ok:r.ok,d:r.ok?await r.json():null}));
    if(!r.ok)throw new Error('sin versión');d=r.d;
  }catch(e){ACT.e='falla';toast('No se pudo buscar','Revisa tu internet y prueba otra vez');return}
  if(!masNueva(d.version,VERSION)){ACT.e='aldia';toast('Estás al día','Tienes la versión '+VERSION);setTimeout(()=>{if(ACT.e=='aldia')ACT.e='quieto'},6000);return}
  ACT.v=d.version;ACT.e='baja';ACT.p=0;
  try{await(PC?PC.baja(p=>ACT.p=p):bajaDroid(d));ACT.e='lista'}catch(e){ACT.e='falla';toast('No se pudo bajar','Revisa tu internet y prueba otra vez');return}
  // en medio de una pelea o una sala no se corta el juego: espera otro toque
  if(Game.mode=='play'||RED.rol)toast('Versión '+ACT.v+' lista','Toca '+nomAct()+' cuando quieras');else{toast('Versión '+ACT.v+' lista','Tu partida se conserva');await espera(700);instala()}}
/* ---------- pantalla completa ---------- */
const puedeLlena=()=>APP!='android'&&(PC||document.documentElement.requestFullscreen);
function pantallaLlena(){if(PC){PC.pantalla();return}const e=document.documentElement;document.fullscreenElement?document.exitFullscreen():e.requestFullscreen().then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>toast('No se pudo','Tu navegador no lo permite aquí'))}
