/* La página del Libro espera: solo avanza con Seguir, y no la dan vuelta los golpes apurados. Uso: node tests/paginas.js [foto] */
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');
(async()=>{const b=await chromium.launch();for(const tactil of[true,false]){const c=await b.newContext({viewport:{width:tactil?1202:1067,height:tactil?540:600},hasTouch:tactil,isMobile:tactil,deviceScaleFactor:tactil?2:1}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof Game!='undefined'&&save);
 await p.evaluate(()=>{Game.hold=1;save.seen=1;Game.hid=save.hid='stego';charData('stego');window.pasa=s=>{for(let i=0;i<s*60;i++)tick(1/60,1)};Game.go(STAGES[0],false,0);pasa(.2);pagina(2)});
 const estado=()=>p.evaluate(()=>[!!Game.pag,g.parte,!!UI.list.find(e=>e.id=='sigue')]);
 const punto=(x,y)=>p.evaluate(([x,y])=>[innerWidth/2+(x-W/2)*scl,innerHeight/2+(y-H/2)*scl],[x,y]);
 const toca=async(x,y)=>{const q=await punto(x,y);if(tactil)await p.touchscreen.tap(...q);else await p.mouse.click(...q);await p.evaluate(()=>pasa(.05))};
 const tecla=async()=>{await p.keyboard.press('KeyJ');await p.evaluate(()=>pasa(.05))};
 // golpes apurados mientras aparece la hoja
 for(let i=0;i<8;i++){if(tactil){const[x,y]=await p.evaluate(()=>TB().L);await toca(x,y)}else await tecla()}
 await p.evaluate(()=>pasa(.6));assert.equal((await estado())[0],true,'se dio vuelta con golpes apurados');
 await p.evaluate(()=>pasa(30));assert.deepEqual(await estado(),[true,2,true],'la página no esperó');
 if(process.argv[2])await p.screenshot({path:process.argv[2]+(tactil?'-celular':'-pc')+'.jpg',type:'jpeg',quality:88});
 if(tactil){const[x,y]=await p.evaluate(()=>TB().L);await toca(x,y);await p.evaluate(()=>pasa(1));assert.equal((await estado())[0],true,'tocar donde va Golpe no debe dar vuelta la página')}
 if(tactil){const q=await p.evaluate(()=>{const e=UI.list.find(e=>e.id=='sigue');return[e.x+e.w/2,e.y+e.h/2]});await toca(...q)}else await tecla();
 await p.evaluate(()=>pasa(1));assert.equal((await estado())[0],false,'Seguir no avanzó');assert.deepEqual(err,[]);await c.close()}
 await b.close();console.log('OK páginas')})().catch(e=>{console.error(e.message||e);process.exit(1)});
