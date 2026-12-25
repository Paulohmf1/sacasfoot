// Sacasfoot desktop launcher.
// - Serve o jogo em app://sacasfoot (mesma origem sempre, então os saves sobrevivem a qualquer atualização).
// - Atualiza o JOGO e os DADOS das ligas sem reinstalar nem reiniciar: baixa do GitHub, confere o SHA-256 e recarrega a janela.
// - O instalador (este launcher) se atualiza à parte, pelo electron-updater, só quando o próprio launcher muda.
const { app, BrowserWindow, Menu, protocol, net, dialog, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { pathToFileURL } = require('url');
const { autoUpdater } = require('electron-updater');

const REPO = 'https://raw.githubusercontent.com/Paulohmf1/sacasfoot';
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }]);

const bundled = path.join(__dirname, 'app');
let content, settingsFile, win, busy = false;
const readJSON = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const settings = () => readJSON(settingsFile) || { channel: 'stable' };
const branch = () => settings().channel === 'beta' ? 'game-beta' : 'game';
const newer = (a, b) => { const x = String(a || '0').split('.').map(Number), y = String(b || '0').split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
function gameInfo() { const g = readJSON(path.join(content, 'game.json')); return g && fs.existsSync(path.join(content, 'game.html')) && !newer(app.getVersion(), g.version) ? g : { version: app.getVersion(), bundled: true }; }
function dataInfo() { return readJSON(path.join(content, 'data', 'manifest.json')); }
function status(text, pct) { if (win && !win.isDestroyed()) win.webContents.send('launcher:status', { text, pct }); }

async function fetchJSON(url) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
  try { const r = await net.fetch(url + '?t=' + Date.now(), { signal: ctl.signal, cache: 'no-store' }); return r.ok ? await r.json() : null; } catch { return null; } finally { clearTimeout(t); }
}
async function download(url, sha, dest, label) {
  const r = await net.fetch(url + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) throw new Error('download ' + r.status);
  const total = Number(r.headers.get('content-length')) || 0, reader = r.body.getReader(), parts = []; let got = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(Buffer.from(value)); got += value.length; status(label + (total ? ` · ${Math.round(got * 100 / total)}%` : ` · ${(got / 1e6).toFixed(1)} MB`), total ? got / total : null); }
  const buf = Buffer.concat(parts);
  if (sha && crypto.createHash('sha256').update(buf).digest('hex') !== sha) throw new Error('arquivo corrompido');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest + '.tmp', buf); fs.renameSync(dest + '.tmp', dest);
}
async function check() {
  const [gm, dm] = await Promise.all([fetchJSON(`${REPO}/${branch()}/manifest.json`), fetchJSON(`${REPO}/data/data/manifest.json`)]);
  const g = gameInfo(), d = dataInfo();
  return { game: gm && newer(gm.version, g.version) ? gm : null, data: dm && (!d || dm.dataVersion !== d.dataVersion) ? dm : null, channel: settings().channel };
}
async function update() {
  status('Procurando atualizações…');
  const c = await check(); let changed = [];
  try {
    if (c.game) { await download(`${REPO}/${branch()}/${c.game.file}`, c.game.sha256, path.join(content, 'game.html'), 'Baixando o jogo ' + c.game.version); fs.writeFileSync(path.join(content, 'game.json'), JSON.stringify({ version: c.game.version, sha256: c.game.sha256, channel: c.channel })); changed.push('jogo ' + c.game.version); }
    if (c.data) { await download(`${REPO}/data/data/leagues.json`, c.data.sha256, path.join(content, 'data', 'leagues.json'), 'Baixando elencos atualizados'); fs.writeFileSync(path.join(content, 'data', 'manifest.json'), JSON.stringify(c.data)); changed.push('dados das ligas'); }
  } catch (e) { status('Não deu para atualizar agora (' + e.message + '). Abrindo a versão que já está no computador.'); await new Promise(r => setTimeout(r, 1500)); }
  return changed;
}
async function boot() {
  if (busy) return; busy = true;
  try {
    await win.loadURL('app://sacasfoot/launcher.html');
    const changed = await update();
    status(changed.length ? 'Atualizado: ' + changed.join(' e ') : 'Tudo em dia', 1);
    await new Promise(r => setTimeout(r, changed.length ? 900 : 300));
    await win.loadURL('app://sacasfoot/index.html');
  } finally { busy = false; }
}
function createWindow() {
  win = new BrowserWindow({ width: 1400, height: 900, minWidth: 900, minHeight: 600, title: 'Sacasfoot', backgroundColor: '#0b1622', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, devTools: !app.isPackaged, preload: path.join(__dirname, 'preload.js') } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  win.removeMenu();
  // Alt sozinho, F12, Ctrl+Shift+I/J/C, Ctrl+U e Ctrl+R/F5 não fazem nada no jogo instalado. F11 alterna a tela cheia.
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return; const k = (i.key || '').toLowerCase(), c = i.control || i.meta;
    if (k === 'f11') { e.preventDefault(); win.setFullScreen(!win.isFullScreen()); return; }
    if (k === 'alt' || k === 'f12' || k === 'f5' || (c && i.shift && ['i', 'j', 'c'].includes(k)) || (c && ['u', 'r'].includes(k))) e.preventDefault();
  });
  boot();
}
function shellUpdates() {
  autoUpdater.autoDownload = true;
  autoUpdater.on('update-downloaded', async info => {
    const r = await dialog.showMessageBox(win, { type: 'info', buttons: ['Reiniciar agora', 'Depois'], defaultId: 0, title: 'Atualização do launcher', message: 'Uma nova versão do launcher (' + info.version + ') foi baixada.', detail: 'Ela só troca o programa que abre o jogo. Seus saves continuam guardados.' });
    if (r.response === 0) autoUpdater.quitAndInstall();
  });
  autoUpdater.on('error', () => {});
  autoUpdater.checkForUpdates().catch(() => {});
}

// Sem menu do Electron (Arquivo/Editar/Exibir): o Alt não abre nada e os atalhos de recarregar e de ferramentas de desenvolvedor deixam de existir.
Menu.setApplicationMenu(null);

app.whenReady().then(() => {
  content = path.join(app.getPath('userData'), 'content'); settingsFile = path.join(app.getPath('userData'), 'settings.json');
  protocol.handle('app', req => {
    const rel = decodeURIComponent(new URL(req.url).pathname).replace(/^\/+/, '');
    let file;
    if (rel === 'index.html' && !gameInfo().bundled) file = path.join(content, 'game.html');
    else if (rel.startsWith('data/') && fs.existsSync(path.join(content, rel))) file = path.join(content, rel);
    else file = path.join(bundled, rel);
    const root = file.startsWith(content) ? content : bundled;
    if (!path.normalize(file).startsWith(root)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  ipcMain.handle('launcher:info', () => ({ launcher: app.getVersion(), game: gameInfo().version, data: dataInfo()?.dataVersion || null, channel: settings().channel }));
  ipcMain.handle('launcher:check', () => check());
  ipcMain.handle('launcher:apply', () => boot());
  ipcMain.handle('launcher:setChannel', (_e, ch) => { if (!['stable', 'beta'].includes(ch)) return false; fs.writeFileSync(settingsFile, JSON.stringify({ ...settings(), channel: ch })); return true; });
  createWindow();
  setInterval(async () => { if (!win || win.isDestroyed() || busy) return; const c = await check(); if (c.game || c.data) win.webContents.send('launcher:available', { game: c.game?.version || null, data: c.data?.dataVersion || null }); }, 20 * 60 * 1000);
  if (app.isPackaged) shellUpdates();
});
app.on('window-all-closed', () => app.quit());
