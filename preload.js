const {contextBridge,ipcRenderer}=require('electron');contextBridge.exposeInMainWorld('desk',{pin:()=>ipcRenderer.invoke('pin')});
