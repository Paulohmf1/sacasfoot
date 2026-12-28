// aplicativo de teste: mesma janela e travas do .exe. GAME=html  RUN=roteiro.js
const {app,BrowserWindow,Menu,protocol,net,ipcMain}=require('electron');const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const H=process.env.HOSTN||'sacasfoot';app.setPath('userData','/tmp/t/el/ud-'+H+'-'+process.pid);
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true}}]);Menu.setApplicationMenu(null);
app.whenReady().then(async()=>{
 const root=H==='sacasfoot'?'/home/claude/paulohmf1/w160/app':'/home/claude/paulohmf1/w160/cs/app';
 protocol.handle('app',r=>{const rel=decodeURIComponent(new URL(r.url).pathname).slice(1);const f=rel==='index.html'?process.env.GAME:path.join(root,rel);return fs.existsSync(f)?net.fetch(pathToFileURL(f).toString()):new Response('x',{status:404})});
 ipcMain.handle('launcher:info',()=>({launcher:'0.21.0',game:'2.0.23',data:null,channel:'stable'}));ipcMain.handle('launcher:check',()=>({game:null,data:null,channel:'stable'}));ipcMain.handle('launcher:apply',()=>1);ipcMain.handle('launcher:setChannel',()=>true);
 const win=new BrowserWindow({width:+process.env.W||1400,height:+process.env.HH||900,show:true,backgroundColor:'#0b1622',webPreferences:{contextIsolation:true,sandbox:true,preload:path.join(__dirname,'preload.js'),backgroundThrottling:false}});
 const log=[];win.webContents.on('console-message',(e)=>{const m=e.message||'';if((e.level==='error'||/prompt/.test(m))&&!/ERR_|Failed to load/.test(m))log.push(m.slice(0,200))});
 await win.loadURL('app://'+H+'/index.html');
 const w=ms=>new Promise(r=>setTimeout(r,ms)),ev=c=>win.webContents.executeJavaScript('(()=>{'+c+'})()'),shot=async n=>fs.writeFileSync(n,(await win.webContents.capturePage()).toPNG());
 await w(1500);try{await require(path.resolve(process.env.RUN))({win,w,ev,shot,log})}catch(e){console.log('ERRO',e.stack||e)}console.log('log',JSON.stringify([...new Set(log)].slice(0,12)));app.exit(0)});
