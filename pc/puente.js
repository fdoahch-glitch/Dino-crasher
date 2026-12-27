'use strict';
/* Lo único que el juego puede pedirle al programa. */
const {contextBridge,ipcRenderer}=require('electron');
const version=(process.argv.find(a=>a.startsWith('--mocha-version='))||'').split('=')[1]||'';
contextBridge.exposeInMainWorld('MochaPC',{version,
  abre:u=>ipcRenderer.send('abre',u),pantalla:()=>ipcRenderer.send('pantalla'),salir:()=>ipcRenderer.send('salir'),limite:b=>ipcRenderer.sendSync('limite',!!b),
  busca:()=>ipcRenderer.invoke('busca'),baja:f=>{ipcRenderer.removeAllListeners('avance');ipcRenderer.on('avance',(_,p)=>f(p));return ipcRenderer.invoke('baja')},instala:()=>ipcRenderer.send('instala')});
