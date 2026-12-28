'use strict';
/* Red local del programa de Windows: encuentra salas en la misma Wi-Fi (UDP) y lleva los mensajes entre los equipos (TCP).
   No usa internet ni servidores. Habla igual que android/java/.../Red.java: una línea de texto por mensaje.
   Avisos hacia el juego, uno por línea: tipo, número de conexión y texto, separados por tabulador.
   s: sala vista · e: entró alguien · x: se fue alguien · c: conectado · f: sin conexión · m: mensaje · n: no se pudo abrir la sala */
const dgram=require('dgram'),net=require('net'),os=require('os');
const PUERTO=47610,MARCA='MOCHA1',MAXENT=65536,MAXSAL=8e6,CUPO=10;
module.exports=avisa=>{
  let oidor=null,buscador=null,reloj=null,srv=null,yo=null,info='',n=0;const con=new Map(),di=(t,c,s='')=>avisa(t+'\t'+c+'\t'+s+'\n');
  const redes=()=>Object.values(os.networkInterfaces()).flat().filter(i=>i&&i.family=='IPv4'&&!i.internal);
  const num=ip=>ip.split('.').reduce((a,b)=>a*256+ +b,0),ip=v=>[24,16,8,0].map(k=>Math.floor(v/2**k)%256).join('.');
  const difusion=()=>['255.255.255.255',...redes().map(i=>{const m=num(i.netmask),a=num(i.address);return ip(a-a%(2**32-m)+(2**32-m)-1)})];
  const cierra=s=>{try{s&&s.close()}catch(e){}};
  const tubo=()=>{const s=dgram.createSocket({type:'udp4',reuseAddr:true});s.on('error',()=>{});return s};
  /* la sala contesta a quien pregunta y además se anuncia cada segundo */
  function abre(){let k=0;const intenta=p=>{srv=net.createServer(entra);srv.on('error',()=>{srv=null;if(k++<3)intenta(k<3?PUERTO+k:0);else di('n',0)});srv.listen(p,'0.0.0.0',()=>{
      oidor=tubo();oidor.on('message',(m,r)=>{if(String(m)==MARCA+'?')oidor.send(ficha(),r.port,r.address)});oidor.bind(PUERTO,()=>{try{oidor.setBroadcast(true)}catch(e){}});
      reloj=setInterval(()=>{if(srv&&srv.listening)for(const d of difusion())oidor.send(ficha(),PUERTO+9,d,()=>{})},1000)})};intenta(PUERTO)}
  const ficha=()=>MARCA+'!'+srv.address().port+'\t'+info;
  function entra(s){if(con.size>=CUPO){s.destroy();return}const c=++n;con.set(c,s);cuida(s,MAXENT,l=>di('m',c,l),()=>{if(con.delete(c))di('x',c)});di('e',c)}
  function cuida(s,max,linea,fin){let r='';s.setNoDelay(true);s.setKeepAlive(true,5000);s.setEncoding('utf8');s.on('data',d=>{r+=d;let i;while((i=r.indexOf('\n'))>=0){linea(r.slice(0,i));r=r.slice(i+1)}if(r.length>max)s.destroy()});s.on('error',()=>{});s.on('close',fin)}
  /* quien busca pregunta a toda la red y, por si el aparato no deja pasar avisos generales, equipo por equipo */
  function busca(){let k=0;buscador=tubo();const oye=(m,r)=>{const t=String(m);if(!t.startsWith(MARCA+'!'))return;const i=t.indexOf('\t');di('s',0,r.address+' '+t.slice(MARCA.length+1,i)+' '+t.slice(i+1))};buscador.on('message',oye);
    buscador.bind(PUERTO+9,()=>{try{buscador.setBroadcast(true)}catch(e){}const b=buscador,va=()=>{if(b!==buscador)return;const L=difusion();if(k++%4==1)for(const i of redes()){const a=num(i.address),z=a-a%256;for(let j=1;j<255;j++)L.push(ip(z+j))}for(const d of L)b.send(MARCA+'?',PUERTO,d,()=>{})};va();b.reloj=setInterval(va,1000)})}
  function para(){if(buscador){clearInterval(buscador.reloj);cierra(buscador);buscador=null}}
  function calla(){clearInterval(reloj);cierra(oidor);cierra(srv);oidor=srv=null;const L=[...con.values()];con.clear();for(const s of L)s.end()}
  function une(h,p){suelta();const s=yo=net.connect({host:h,port:p});let ok=0;const t=setTimeout(()=>{if(!ok)s.destroy()},4000);s.on('connect',()=>{ok=1;clearTimeout(t);di('c',0)});cuida(s,MAXSAL,l=>{if(s===yo)di('m',0,l)},()=>{clearTimeout(t);if(s===yo){yo=null;di('f',0)}})}
  function suelta(){const s=yo;yo=null;s&&s.end()}
  const manda=(s,m)=>{if(!s)return;if(s.writableLength>MAXSAL)s.destroy();else s.write(m)};
  return{
    pide(o){if(o.o=='busca'){if(!buscador)busca()}else if(o.o=='para')para();else if(o.o=='abre'){calla();info=String(o.i);abre()}else if(o.o=='info')info=String(o.i);else if(o.o=='cierra')calla();else if(o.o=='une')une(String(o.ip),o.p|0);else if(o.o=='sale')suelta();else if(o.o=='echa'){const s=con.get(o.c);s&&s.end()}},
    /* c: -1 al anfitrión, 0 a todos, o el número de una conexión */
    di(c,m){m=String(m)+'\n';if(c<0)manda(yo,m);else if(c)manda(con.get(c),m);else for(const s of con.values())manda(s,m)},
    fin(){para();calla();suelta()}}};
