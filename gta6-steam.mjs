// GTA VI to Steam. Based on Taiga Launcher by Taiga (GabrielTaiga), see NOTICE.
//   node gta6-steam.mjs            find ports and add them to Steam as one game with launch options
//   node gta6-steam.mjs autostart  keep the achievements panel in Steam, also after restarts (add does this too)
//   node gta6-steam.mjs autostart off
//   node gta6-steam.mjs watch      the same helper in a visible window
//   node gta6-steam.mjs pictures [saved page]  download cover, banner, logo and wide cover, import the achievement pictures
//   node gta6-steam.mjs remove     take the game out of Steam again
//   node gta6-steam.mjs test       show a sample popup
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import {execFileSync, spawn} from 'node:child_process';
import {SteamInjector, steamLaunchArgs} from './lib/steam-inject.mjs';
import {findPorts, portAt, progressFile, note, achievements, freshUnlocks} from './lib/ports.mjs';
import {TROPHIES, PARODY, download, findPage, importIcons} from './lib/pictures.mjs';

const HERE = import.meta.dirname, TITLE = 'Grand Theft Auto VI', DB = path.join(HERE, 'added.json'), ART = path.join(HERE, 'art');
const file = (...p) => fs.readFileSync(path.join(HERE, ...p), 'utf8'), sleep = ms => new Promise(r => setTimeout(r, ms));
const added = () => (fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB, 'utf8')) : []).map(g => g.ports ? g : {...g, ports: [{name: g.port, exe: g.exe}]}); // the first version had one entry per port
const optionsFor = exe => `"${path.join(HERE, 'play.vbs')}" "${process.execPath}" "${exe}"`;
const saveAdded = list => fs.writeFileSync(DB, JSON.stringify(list, null, 1));
const log = text => fs.appendFileSync(path.join(HERE, 'log.txt'), new Date().toISOString() + ' ' + text + '\n');
const artFile = name => path.join(ART, name), blur = () => fs.existsSync(artFile('blur.jpg')) ? 'data:image/jpeg;base64,' + fs.readFileSync(artFile('blur.jpg'), 'base64') : '';
const cover = appid => fs.existsSync(artFile('cover.png')) ? `https://steamloopback.host/customimages/${appid}p.png?v=${Math.round(fs.statSync(artFile('cover.png')).mtimeMs)}` : ''; // Steam's own copy
const reg = (key, name) => { try { return execFileSync('reg.exe', ['query', key, '/v', name], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).match(/REG_\w+\s+(.+)/)?.[1].trim() || ''; } catch { return ''; } };
const running = image => execFileSync('tasklist.exe', ['/FI', 'IMAGENAME eq ' + image, '/FO', 'CSV', '/NH'], {encoding: 'utf8'}).toLowerCase().includes(image);
const steamDir = () => path.normalize(reg('HKCU\\Software\\Valve\\Steam', 'SteamPath'));

function pageData() {
 return added().map(g => ({appid: g.appid, name: g.name, cover: cover(g.appid), blur: blur(), last: g.last || 0, seconds: g.seconds || 0, list: achievements(g.ports.map(p => p.exe)), ports: g.ports.map(p => ({name: p.name, options: optionsFor(p.exe), note: note(p.exe)}))}));
}
function newInjector() {
 return new SteamInjector({version: String(Date.now()), interval: 1000, log, scripts: async () => ({shared: file('lib', 'notify.js'), library: file('lib', 'panel.js').replace('(__GAMES__)', () => `(${JSON.stringify(pageData())})`)})});
}
async function connect(steam, seconds = 90) {
 steam.start();
 for (let i = 0; i < seconds * 2; i++) { if (await steam.evaluateShared('!!(window.SteamClient?.Apps?.AddShortcut && window.appStore)')) return; await sleep(500); }
 throw Error('Could not connect to Steam. ' + steam.lastError);
}
// Redraws the achievements in Steam's library window with the current data.
async function refreshPage(steam) {
 await steam.reload();
 for (let i = 0; i < 24; i++) { await sleep(500); if ([...steam.injected.values()].includes('library')) return; }
 console.log('Note: the achievements panel could not be placed. Open the Steam library and run "watch".');
}
const portOpen = () => fetch('http://127.0.0.1:8080/json/version', {signal: AbortSignal.timeout(1500)}).then(r => r.json()).then(v => /Valve Steam/i.test(v['User-Agent']), () => false);

// Steam only lets local programs talk to its interface when it was started with this switch.
async function readySteam(ask) {
 if (await portOpen()) return;
 const dir = steamDir(), exe = path.join(dir, 'steam.exe');
 if (!fs.existsSync(exe)) throw Error('Steam was not found on this PC.');
 if (running('steam.exe')) {
  if (!/^y/i.test(await ask('Steam must restart once to allow this. Close any game first. Restart now? (y/n) '))) throw Error('Stopped. Nothing was changed.');
  spawn(exe, ['-shutdown'], {stdio: 'ignore'});
  for (let i = 0; running('steam.exe') || running('steamwebhelper.exe'); i++) { if (i > 60) throw Error('Steam did not close. Close it yourself and run this again.'); await sleep(1000); }
 }
 fs.writeFileSync(path.join(dir, '.cef-enable-remote-debugging'), '');
 spawn(exe, steamLaunchArgs(), {detached: true, stdio: 'ignore'}).unref();
}
async function liveSync(steam, item) {
 const r = JSON.parse(await steam.evaluateShared(`${file('lib', 'live-sync.js').trim().replace(/;$/, '')}(${JSON.stringify(item)}, [])`) || '{"ok":false,"error":"no answer from Steam"}');
 if (!r.ok) throw Error('Steam refused: ' + r.error);
 return r.appid;
}

const makeArt = game => execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(HERE, 'scripts', 'art.ps1'), '-Game', game, '-Out', ART, '-Own', path.join(HERE, 'own')]);
// One picture per call: Steam's reply times out on several large ones.
async function sendArt(steam, appid) { for (const [type, n] of ['cover.png', 'hero.jpg', 'logo.png', 'wide.png'].entries()) await liveSync(steam, {appid, artOnly: true, art: [{type, ext: n.slice(-3), b64: fs.readFileSync(artFile(n), 'base64')}]}); }

async function pictures(ask, page) {
 const own = path.join(HERE, 'own'), had = fs.existsSync(own) ? fs.readdirSync(own).filter(n => /^(cover|hero|logo|wide)\.(png|jpg)$/i.test(n)) : [];
 console.log('Which look do you want?\n  1. Official: the GTA VI cover, banner and logo, downloaded from SteamGridDB\n  2. Claude Theft Auto: the parody look, downloaded from Image Chest');
 const look = (await ask(had.length ? `1 or 2 replaces ${had.join(', ')} in the "own" folder. Enter = keep them: ` : '1 or 2 (Enter = 1): ')).trim() || (had.length ? '' : '1');
 if (look === '1') { console.log('Downloading cover, banner, logo and wide cover...'); await download(own); }
 else if (look === '2') {
  console.log('Downloading the Claude Theft Auto pictures...');
  const raw = fs.mkdtempSync(path.join(os.tmpdir(), 'vicedeck-'));
  try {
   if ((await download(raw, PARODY)).length) throw Error('Not every picture could be downloaded, so nothing was changed. Try again later, or choose 1.');
   try { execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(HERE, 'scripts', 'parody.ps1'), '-From', raw, '-To', own], {windowsHide: true, stdio: 'pipe'}); }
   catch (e) { throw Error('Windows could not open the pictures. Install "WebP Image Extensions" from the Microsoft Store and try again.\n' + String(e.stderr || e.message).trim().split('\n')[0]); }
   fs.rmSync(path.join(own, 'hero.jpg'), {force: true});
  } finally { fs.rmSync(raw, {recursive: true, force: true}); }
 }
 else console.log('Kept your pictures.');

 const folders = [reg('HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Shell Folders', '{374DE290-123F-4565-9164-39C4925E467B}'), path.join(process.env.USERPROFILE || '', 'Downloads'), HERE].filter(Boolean);
 if (page && !fs.existsSync(page)) throw Error('File not found: ' + page);
 if (look !== '2') page ||= findPage(folders);
 if (!page && look !== '2') {
  // PSNProfiles only lets people in, not scripts, so the page is opened for the user to save.
  console.log(`\nThe achievement pictures are on a page only you can save. It opens in your browser now:\n  ${TROPHIES}\n  1. Press Ctrl+S.\n  2. Choose "Webpage, Complete" and save it in Downloads.`);
  spawn('explorer.exe', [TROPHIES], {detached: true, stdio: 'ignore'}).unref();
  while (!page) { if (/^s/i.test(await ask('Press Enter when it is saved, or type S to skip: '))) break; if (!(page = findPage(folders))) console.log('Not found yet. It must be in ' + folders[0]); }
 }
 if (page) {
  const missing = importIcons(page, path.join(HERE, 'lib', 'icons'));
  console.log(`Achievement pictures: ${54 - missing.length} of 54 imported from ${page}` + (missing.length ? `\nMissing: ${missing.join(', ')}. Save the page again as "Webpage, Complete" after it has fully loaded.` : ''));
 }

 const game = added()[0]; if (!game) { console.log('\nPictures are ready. Now run "Add GTA VI to Steam.cmd".'); return; }
 console.log('Putting the pictures in Steam...');
 const {art} = findPorts(); if (!art) throw Error('The game folder with xbs_splash.png was not found.');
 await readySteam(ask); await stopHelper();
 // Connecting draws the page, so the art is made after it: otherwise Steam keeps the old cover under the new one's address.
 try { const steam = newInjector(); await connect(steam); try { makeArt(art); await sendArt(steam, game.appid); } finally { steam.stop(); } } finally { await autostart(true); }
 console.log('Done. The new pictures are on the Steam page.');
}

async function add(ask) {
 console.log('Looking for GTA VI ports on all drives...');
 const {ports, art} = findPorts();
 if (!ports.length) throw Error('No supported port was found.');
 ports.forEach((p, i) => console.log(`  ${i + 1}. ${p.name}  ${p.exe}${p.problem ? '  [not ready: ' + p.problem + ']' : ''}`));
 const answer = (await ask('Which ones should be launch options? Enter = all that are ready, or numbers like 1,3 (the first is the default): ')).trim().toLowerCase();
 const picked = !answer || answer === 'all' ? ports.filter(p => !p.problem) : [...new Set(answer.split(/[\s,]+/))].map(n => ports[n - 1]);
 if (!picked.length) throw Error('No port is ready to play yet.');
 if (picked.some(p => !p)) throw Error('That number is not in the list.');
 const notReady = picked.find(p => p.problem); if (notReady) throw Error(`${notReady.name} is not ready: ${notReady.problem}.`);
 if (!art) console.log('No game folder with artwork found: the entry will have no cover.');

 await readySteam(ask);
 const steam = newInjector(); await connect(steam);
 try {
  if (art) makeArt(art);
  const account = Number(reg('HKCU\\Software\\Valve\\Steam\\ActiveProcess', 'ActiveUser')), vdf = path.join(steamDir(), 'userdata', String(account), 'config', 'shortcuts.vdf');
  if (fs.existsSync(vdf)) fs.copyFileSync(vdf, path.join(HERE, `shortcuts-backup-${Date.now()}.vdf`));
  const list = added(), old = list.find(g => g.name === TITLE) || list[0], rest = list.filter(g => g !== old);
  const appid = await liveSync(steam, {appid: old?.appid, name: TITLE, exe: `"${path.join(process.env.SystemRoot, 'System32', 'wscript.exe')}"`, startDir: `"${HERE}"`, options: optionsFor(picked[0].exe), icon: art && path.join(ART, 'icon.png'), taken: rest.map(g => g.appid)});
  const game = {appid, name: TITLE, ports: picked.map(p => ({name: picked.filter(x => x.name === p.name).length > 1 ? `${p.name} (${path.basename(p.dir)})` : p.name, exe: p.exe})), last: Math.max(0, ...list.map(g => g.last || 0)), seconds: list.reduce((n, g) => n + (g.seconds || 0), 0)};
  saveAdded([game, ...rest]);
  if (art) await sendArt(steam, appid);
  await steam.evaluateShared(`SteamClient.Apps.SetCustomLogoPositionForApp(${appid}, ${JSON.stringify(JSON.stringify({nVersion: 1, logoPosition: {pinnedPosition: 'BottomLeft', nWidthPct: 45, nHeightPct: 75}}))}); 1`);
  // Entries from the first version, one per port, are launch options now.
  while (rest.length) { await liveSync(steam, {remove: true, appid: rest[0].appid}); console.log(`Removed the extra entry "${rest.shift().name}".`); saveAdded([game, ...rest]); }
  console.log(`Added "${TITLE}" with ${picked.length} launch option${picked.length > 1 ? 's' : ''}: ${picked.map(p => p.name).join(', ')}.`);
  await refreshPage(steam);
 } finally { steam.stop(); }
}
const PIPE = '\\\\.\\pipe\\gta6-steam', RUN = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', RUN_NAME = 'GTA VI to Steam';
// Connecting to the pipe tells a running helper to quit. A running game keeps going.
const stopHelper = () => new Promise(ok => { const s = net.connect(PIPE); s.on('error', () => ok()); s.on('close', () => ok()); setTimeout(() => { s.destroy(); ok(); }, 2000); });
async function autostart(on) {
 await stopHelper();
 if (!on) { if (reg(RUN, RUN_NAME)) execFileSync('reg.exe', ['delete', RUN, '/v', RUN_NAME, '/f'], {stdio: 'ignore'}); return; }
 const wscript = path.join(process.env.SystemRoot, 'System32', 'wscript.exe'), args = [path.join(HERE, 'watch.vbs'), process.execPath];
 execFileSync('reg.exe', ['add', RUN, '/v', RUN_NAME, '/t', 'REG_SZ', '/d', [wscript, ...args].map(a => `"${a}"`).join(' '), '/f'], {stdio: 'ignore'});
 spawn(wscript, args, {detached: true, stdio: 'ignore'}).unref();
}
async function remove() {
 const list = added(); if (!list.length) throw Error('This tool has not added anything.');
 await autostart(false);
 const steam = newInjector(); await connect(steam);
 try { for (const g of list) { await liveSync(steam, {remove: true, appid: g.appid}); console.log('Removed ' + g.name); } saveAdded([]); await refreshPage(steam); } finally { steam.stop(); }
}

// Only one copy (the helper or the running game) talks to Steam, so nothing is drawn or shown twice.
async function watch(until) {
 let owner = false; const lock = net.createServer(s => { s.destroy(); if (!until) process.exit(0); });
 const steam = newInjector(); lock.on('error', () => {}); lock.on('listening', () => { owner = true; steam.start(); });
 const marker = path.join(steamDir(), '.cef-enable-remote-debugging'); let lastError = '';
 const seen = new Map(), marks = new Map(); let over = false; until?.then(() => { over = true; });
 for (;;) {
  const last = over; if (!owner) lock.listen(PIPE);
  if (!fs.existsSync(marker) && fs.existsSync(path.dirname(marker))) try { fs.writeFileSync(marker, ''); } catch {} // Steam reads this when it starts
  let changed = false;
  for (const g of added()) {
   try {
    const exes = g.ports.map(p => p.exe), mark = exes.map(progressFile).map(f => f && fs.statSync(f).mtimeMs).join() + ' ' + (g.last || '');
    if (marks.get(g.appid) === mark) continue;
    const list = achievements(exes), first = !seen.has(g.appid); if (first) seen.set(g.appid, new Set(list.filter(a => a.unlocked).map(a => a.id)));
    marks.set(g.appid, mark); changed ||= !first;
    for (const a of freshUnlocks(list, seen.get(g.appid))) {
     log('Unlocked: ' + a.title);
     if (owner) { if (!await steam.notify({id: a.id, appid: g.appid, title: a.title, description: a.description, icon: a.icon})) log('Steam did not show the popup.'); await sleep(5500); }
    }
   } catch (e) { if (lastError !== e.message) log(g.name + ': ' + (lastError = e.message)); } // half-written file: read again next time
  }
  if (changed && owner) await steam.reload();
  if (last) break; await sleep(1000);
 }
 await sleep(1500); steam.stop(); lock.close();
}
async function play(exe) {
 const p = portAt(exe); if (!p || !fs.existsSync(exe)) throw Error('Port not found: ' + exe);
 log(`Starting ${p.name}: ${exe}`);
 const out = fs.openSync(path.join(HERE, 'game-output.txt'), 'w');
 // A program set to "Run as administrator" cannot be started directly: Windows must ask the user first.
 const asAdmin = () => spawn('powershell.exe', ['-NoProfile', '-Command', "$ErrorActionPreference = 'Stop'; $p = Start-Process -FilePath $env:GTA6_EXE -WorkingDirectory $env:GTA6_DIR -Verb RunAs -PassThru; $p.WaitForExit(); exit $p.ExitCode"], {env: {...process.env, GTA6_EXE: exe, GTA6_DIR: p.dir}, stdio: ['ignore', out, out]});
 const child = p.script ? spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', p.script], {cwd: p.dir, stdio: ['ignore', out, out]}) : spawn(exe, p.args, {cwd: p.dir, stdio: ['ignore', out, out]});
 const began = Date.now(), exit = new Promise((ok, no) => { const done = code => {
  const list = added(), g = list.find(g => g.ports.some(p => p.exe === exe)); // play time, shown on the Steam page
  if (g) { g.last = Math.round(Date.now() / 1000); g.seconds = Math.round((g.seconds || 0) + (Date.now() - began) / 1000); saveAdded(list); }
  ok(code ?? 1);
 };
 child.on('exit', done); child.on('error', e => e.code === 'EACCES' && !p.script ? asAdmin().on('error', no).on('exit', done) : no(e)); });
 exit.catch(() => {});
 await watch(exit.catch(() => 1)); const code = await exit; log('Closed with code ' + code); process.exitCode = code;
}

const [command = 'add', arg] = process.argv.slice(2);
let rl; const ask = q => (rl ||= readline.createInterface({input: process.stdin, output: process.stdout})).question(q);
try {
 if (command === 'add') { await stopHelper(); try { await add(ask); } finally { if (added().length) await autostart(true); } console.log('Done. Search your Steam library for "Grand Theft Auto VI".'); }
 else if (command === 'pictures') await pictures(ask, arg);
 else if (command === 'remove') await remove();
 else if (command === 'autostart') { await autostart(arg !== 'off'); console.log(arg === 'off' ? 'Autostart is off.' : 'The achievements panel now stays after Steam and Windows restarts.'); }
 else if (command === 'play') await play(arg);
 else if (command === 'watch') { console.log('Watching achievements. Close this window to stop.'); await watch(); }
 else if (command === 'test') { const steam = newInjector(); await connect(steam); console.log('Popup shown: ' + await steam.notify({id: 'test', appid: added()[0]?.appid, title: 'Test achievement', description: 'GTA VI popups are working.', icon: achievements([])[3].icon})); await sleep(5500); steam.stop(); }
 else throw Error('Unknown command: ' + command);
} catch (e) { log('Error: ' + e.stack); console.error('\nError: ' + e.message); process.exitCode = 1; }
rl?.close(); process.exit();
