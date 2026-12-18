const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('sacasLauncher', {
  info: () => ipcRenderer.invoke('launcher:info'),
  check: () => ipcRenderer.invoke('launcher:check'),
  apply: () => ipcRenderer.invoke('launcher:apply'),
  setChannel: ch => ipcRenderer.invoke('launcher:setChannel', ch),
  onStatus: cb => ipcRenderer.on('launcher:status', (_e, d) => cb(d)),
  onAvailable: cb => ipcRenderer.on('launcher:available', (_e, d) => cb(d))
});
