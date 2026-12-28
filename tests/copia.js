/* Prueba de «Jugar en Wi-Fi»: lo que ve un invitado es igual a lo que ve quien lleva la pelea, en todas las etapas, jefes y poderes.
   Uso: node tests/copia.js [de] [a]   (etapas; con FOTO=carpeta/ guarda los pares distintos) */
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const de=+(process.argv[2]||0),a=+(process.argv[3]||35),b=await chromium.launch(),p=await b.newPage({viewport:{width:712,height:320}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,400)));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
 await p.evaluate(()=>{Game.hold=1;save.opt.cal=0;save.opt.shake=0;resize();
  const m=document.createElement('canvas');m.width=178;m.height=80;const x=m.getContext('2d',{willReadFrequently:true});
  const pinta=()=>{const t=time,r=Math.random;Math.random=()=>.5;try{for(let i=0;i<4;i++){CX.setTransform(PX,0,0,PX,0,0);CX.globalAlpha=1;DT=0;uiBegin();drawWorld(CX);g.ent?drawEntrada(CX):drawHud(CX);drawCine(CX);uiEnd()}}finally{Math.random=r}time=t;x.drawImage(cv,0,0,178,80);return x.getImageData(0,0,178,80).data};
  window.R={n:0,mal:[],err:{},peso:0,max:0,ms:0,fx:[]};let cod=null,arma=null,G2=null;
  window.nueva=()=>{cod=new Codifica();arma=new Arma();G2=null};
  window.compara=(q,solo)=>{const t0=performance.now(),s=JSON.stringify(cod.foto());R.ms+=performance.now()-t0;R.fotos=(R.fotos||0)+1;R.peso+=s.length;R.max=Math.max(R.max,G2?s.length:0);G2=arma.pon(JSON.parse(s));if(solo)return;R.n++;
   const G1=g;try{const A=pinta(),url=cv.toDataURL('image/jpeg',.6);G2.fx=G1.fx;G2.lat=[];G2.ps.forEach((p,i)=>p.pad=pads[i]);g=G2;const B=pinta();let d=0;for(let i=0;i<A.length;i+=4)if(Math.abs(A[i]-B[i])+Math.abs(A[i+1]-B[i+1])+Math.abs(A[i+2]-B[i+2])>90)d++;d=d/(A.length/4)*100;if(d>1.2)R.mal.push([q,+d.toFixed(1),...(R.mal.length<6?[url,cv.toDataURL('image/jpeg',.6)]:[])])}catch(e){R.err[e.message+' '+(e.stack.split('\n')[1]||'').trim()]=q}finally{g=G1}};
  // dos jugadores que avanzan pegando al azar
  window.corre=(seg,q,cada=45)=>{const N=seg*60;for(let k=0;k<N&&Game.mode=='play';k++){time+=1/60;for(const p of g.ps){p.hp=p.s.hp;p.mp=p.s.mp;if(p.st=='dead')p.st='free';const d=pads[p.i];d.x=k%200<150?1:-1;d.y=Math.sin(k*.05+p.i);if(k%9==p.i*4){const c=pick(['L','L','H','J','M','S','I']);d[c]=1;d.q.push(c)}else for(const c of'LHJMSI')d[c]=0;if(k%420==200+p.i*90){p.pw=100;d.q.push('E')}}
    if(k%90==0)for(const e of g.foes)if(!e.boss&&rnd()<.4&&e.hp>0)hurtF(e,e.max*.5,{src:g.ps[0]});stepWorld(1/60);if(Game.pag){Game.pag=null;return}if(k%2==0)compara(q,k%cada>1)}}});
 for(let i=de;i<=a;i++)await p.evaluate(i=>{const S=STAGES[i];Game.hid='chile';for(let n=0;n<nPartes(i);n++){Game.n=2;save.co=['chile',['arackar','ataca','stego','gonko'][i%4]];Game.mode='play';Game.go(S,false,n);g.ps.forEach(p=>{p.cd={...p.cd,lv:30};p.s=stats(p.cd,p.hid);p.hp=p.s.hp});nueva();corre(8,'etapa '+(i+1)+' parte '+(n+1));
   if(n==nPartes(i)-1)for(const B0 of[S.boss,S.boss2].filter(Boolean)){Game.go(S,false,n);g.bosses=[];g.foes=[];nueva();spawnBoss(B0);corre(30,'jefe '+B0)}}},i);
 const r=await p.evaluate(()=>R);console.log(`etapas ${de+1} a ${a+1}: ${r.n} comparaciones, ${r.mal.length} distintas; ${(r.peso/r.fotos*30/1024).toFixed(0)} KB por segundo; cuadro más grande ${(r.max/1024).toFixed(0)} KB; preparar cada envío ${(r.ms/r.fotos).toFixed(2)} ms`);
 const C={};for(const[q,d]of r.mal)(C[q]=C[q]||[]).push(d);console.log(JSON.stringify(C).slice(0,1500));console.log(r.err);
 if(process.env.FOTO)r.mal.forEach((m,k)=>{if(m[2])for(const j of[2,3])fs.writeFileSync(`${process.env.FOTO}${de}-${k}-${j}.jpg`,Buffer.from(m[j].split(',')[1],'base64'))});
 await b.close();if(Object.keys(r.err).length||r.mal.length>r.n*.02)process.exit(1);console.log('OK copia')})().catch(e=>{console.error(e);process.exit(1)});
