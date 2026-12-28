const {app,BrowserWindow,ipcMain,powerMonitor}=require('electron'),path=require('path');
let w;
if(!app.requestSingleInstanceLock())app.quit();
else{
app.on('second-instance',()=>{if(w){w.restore();w.focus()}});
app.whenReady().then(()=>{
  w=new BrowserWindow({width:1100,height:720,minWidth:760,minHeight:520,backgroundColor:'#1b1d21',autoHideMenuBar:true,
    webPreferences:{preload:path.join(__dirname,'preload.js'),backgroundThrottling:false}});
  w.removeMenu();w.loadFile('index.html');
  const stop=()=>w.webContents.executeJavaScript('pause()');
  powerMonitor.on('suspend',stop);powerMonitor.on('lock-screen',stop);
  ipcMain.handle('pin',()=>{w.setAlwaysOnTop(!w.isAlwaysOnTop());return w.isAlwaysOnTop()});
});
app.on('window-all-closed',()=>app.quit());
}
