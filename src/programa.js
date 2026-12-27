'use strict';
/* Lo que cambia entre la página web, la app de Android y el programa de Windows: versión, actualizar, pantalla y salir. */
const PC=window.MochaPC||null,DROID=window.MochaAndroid||null,APP=PC?'pc':DROID?'android':null;
const REPO='fdoahch-glitch/dino-crasher',BAJADAS='https://github.com/'+REPO+'/releases/latest';
const VERSION=PC?PC.version.replace(/\.0$/,''):DROID?DROID.version():'';
/* ---------- actualizar ---------- */
/* e: quieto, busca, aldia, nueva, baja, lista o pagina */
const ACT={e:'quieto',v:'',p:0,url:''};
const masNueva=(a,b)=>{const n=s=>(s||'').replace(/^v/,'').split('.').map(Number),x=n(a),y=n(b);for(let i=0;i<3;i++)if((x[i]||0)!=(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
const abre=u=>PC?PC.abre(u):DROID?DROID.abre(u):0;
const nomAct=()=>({quieto:'Actualizar',busca:'Buscando…',aldia:'Tienes la última',nueva:'Bajar la '+ACT.v,baja:'Bajando '+ACT.p+' %',lista:'Instalar y abrir',pagina:'Abrir descargas'})[ACT.e];
async function actualiza(){
  if(ACT.e=='busca'||ACT.e=='baja')return;
  if(ACT.e=='lista'){store();PC.instala();return}
  if(ACT.e=='nueva'){if(!PC){abre(ACT.url);toast('Bajando la '+ACT.v,'Al terminar, ábrela. Tu partida se conserva');return}
    ACT.e='baja';ACT.p=0;try{await PC.baja(p=>ACT.p=p);ACT.e='lista';toast('Versión '+ACT.v+' lista','Toca Instalar y abrir')}catch(e){ACT.e='nueva';toast('No se pudo bajar','Revisa tu internet y prueba otra vez')}return}
  ACT.e='busca';
  try{const r=PC?await PC.busca():await fetch('https://api.github.com/repos/'+REPO+'/releases/latest',{cache:'no-store'}).then(async r=>({ok:r.ok,d:r.ok?await r.json():null}));
    if(!r.ok){ACT.e='pagina';abre(BAJADAS);toast('Abrí las descargas','Entra con tu cuenta de GitHub. Tienes la '+VERSION);return}
    const a=(r.d.assets||[]).find(a=>/\.apk$/.test(a.name)==!PC&&/\.(apk|exe)$/.test(a.name));
    if(a&&masNueva(r.d.tag_name,VERSION)){ACT.v=r.d.tag_name.replace(/^v/,'');ACT.url=a.browser_download_url;ACT.e='nueva';toast('Hay una versión nueva','Toca Bajar la '+ACT.v)}else{ACT.e='aldia';toast('Estás al día','Tienes la versión '+VERSION);setTimeout(()=>{if(ACT.e=='aldia')ACT.e='quieto'},6000)}
  }catch(e){ACT.e='quieto';toast('Sin conexión','Para actualizar se necesita internet')}}
/* ---------- pantalla completa ---------- */
const puedeLlena=()=>APP!='android'&&(PC||document.documentElement.requestFullscreen);
function pantallaLlena(){if(PC){PC.pantalla();return}const e=document.documentElement;document.fullscreenElement?document.exitFullscreen():e.requestFullscreen().then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>toast('No se pudo','Tu navegador no lo permite aquí'))}
