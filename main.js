// Sacasfoot desktop: serves the game from app://sacasfoot so saves keep the same origin across updates.
const { app, BrowserWindow, protocol, net, dialog, shell } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');
const { autoUpdater } = require('electron-updater');

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }]);

let win;
function createWindow() {
  win = new BrowserWindow({ width: 1400, height: 900, minWidth: 900, minHeight: 600, title: 'Sacasfoot', backgroundColor: '#101010', autoHideMenuBar: true, webPreferences: { contextIsolation: true, sandbox: true } });
  win.loadURL('app://sacasfoot/index.html');
  // External links open in the user's browser, never inside the game window.
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
}

function checkUpdates() {
  autoUpdater.autoDownload = true;
  autoUpdater.on('update-downloaded', async (info) => {
    const r = await dialog.showMessageBox(win, { type: 'info', buttons: ['Reiniciar agora', 'Depois'], defaultId: 0, title: 'Atualização do Sacasfoot', message: 'A versão ' + info.version + ' foi baixada.', detail: 'Reinicie para usar a nova versão. Seus saves continuam guardados.' });
    if (r.response === 0) autoUpdater.quitAndInstall();
  });
  autoUpdater.on('error', () => {}); // offline or no release yet: the game keeps working
  autoUpdater.checkForUpdates().catch(() => {});
}

app.whenReady().then(() => {
  const root = path.join(__dirname, 'app');
  protocol.handle('app', (req) => {
    const u = new URL(req.url);
    const file = path.normalize(path.join(root, decodeURIComponent(u.pathname)));
    if (!file.startsWith(root)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  createWindow();
  if (app.isPackaged) checkUpdates();
});
app.on('window-all-closed', () => app.quit());
