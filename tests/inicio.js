/* El inicio animado llena la pantalla y solo se omite con su botón. Uso: node tests/inicio.js */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:890,height:400},hasTouch:true,isMobile:true}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(700);
 const en=id=>p.evaluate(id=>{const e=UI.list.find(e=>e.id==id);return[innerWidth/2+(e.x+e.w/2-W/2)*scl,innerHeight/2+(e.y+e.h/2-H/2)*scl]},id);
 await p.touchscreen.tap(...await en('play'));await p.waitForTimeout(1500);assert.equal(await p.evaluate(()=>UI.scr),'peli');
 for(const[x,y]of[[200,100],[445,200],[700,60],[100,380],[600,390]]){await p.touchscreen.tap(x,y);await p.waitForTimeout(120)}for(const k of['Space','Enter','KeyJ','ArrowRight'])await p.keyboard.press(k);await p.waitForTimeout(200);
 const e=await p.evaluate(()=>({scr:UI.scr,i:PELI&&PELI.i,llena:cv.getBoundingClientRect().width>=innerWidth-2&&cv.getBoundingClientRect().height>=innerHeight-2,borde:[...CX.getImageData(cv.width/2|0,3,1,1).data]}));if(process.env.FOTO)await p.screenshot({path:process.env.FOTO,type:'jpeg'});
 assert.equal(e.scr,'peli');assert.equal(e.i,0,'un toque cambió la toma');assert(e.llena,'no llena la pantalla');
 await p.evaluate(()=>lastIn='touch');await p.waitForTimeout(100);await p.touchscreen.tap(...await en('skip'));await p.waitForTimeout(300);assert.notEqual(await p.evaluate(()=>UI.scr),'peli');assert.deepEqual(err,[]);console.log('OK inicio',JSON.stringify(e));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
