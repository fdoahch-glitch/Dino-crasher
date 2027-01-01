'use strict';
/* Lo único que el juego puede pedirle al programa. */
const {contextBridge,ipcRenderer}=require('electron');
const version=(process.argv.find(a=>a.startsWith('--mocha-version='))||'').split('=')[1]||'';
let llego='';ipcRenderer.on('red',(_,s)=>{llego+=s});
contextBridge.exposeInMainWorld('MochaPC',{version,linux:process.platform==='linux',
  resolucion:()=>ipcRenderer.sendSync('resolucion'),cambiaResolucion:()=>ipcRenderer.sendSync('cambiaResolucion'),
  pantalla:()=>ipcRenderer.send('pantalla'),salir:()=>ipcRenderer.send('salir'),limite:b=>ipcRenderer.sendSync('limite',!!b),
  red:p=>{const o=JSON.parse(p);ipcRenderer.send('red',o)},redDi:(c,m)=>ipcRenderer.send('redDi',c,m),redLee:()=>{const s=llego;llego='';return s},
  busca:()=>ipcRenderer.invoke('busca'),baja:f=>{ipcRenderer.removeAllListeners('avance');ipcRenderer.on('avance',(_,p)=>f(p));return ipcRenderer.invoke('baja')},instala:()=>ipcRenderer.send('instala')});
