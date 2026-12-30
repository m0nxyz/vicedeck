// Finds GTA VI PC ports and reads their achievement progress. Each launch method below was read from the port's own docs or files.
import fs from 'node:fs';
import path from 'node:path';

const has = (...p) => fs.existsSync(path.join(...p));
const PORTS = [
 {name: 'Larp More Better', exe: /^larp-launcher\.exe$/i, only: d => has(d, 'lmb.toml') || has(d, 'larp-manifest.json'), args: ['--play'], problem: d => has(d, 'larp.exe') ? '' : 'open larp-launcher.exe and finish setup first'},
 {name: 'larp', exe: /^larp\.exe$/i, only: d => has(d, 'launch.ps1'), script: 'launch.ps1', problem: d => { const g = read(path.join(d, '..', 'options.ini')).match(/^\s*game_dir\s*=\s*(.+?)\s*$/m)?.[1]; return g && has(g, GAME) ? '' : 'run configure.cmd first'; }},
 {name: "America's Launcher", exe: /^AmericasLauncher\.exe$/i},
 {name: 'VIctory Bogdy', exe: /^VIctory-Bogdy-Launcher\.exe$/i},
 {name: 'Vodka', exe: /^vodka-launcher\.exe$/i},
 {name: 'Vodka Continued', exe: /^vodka-continued-launcher\.exe$/i},
 {name: 'Nerr', exe: /^Nerr\.exe$/i},
 {name: 'Shadder', exe: /^Shadder\.exe$/i},
 {name: 'MiniXS', exe: /^MiniXS\.exe$/i},
];
const SKIP = /^(windows|\$.*|system volume information|node_modules|\.git|target|winsxs|programdata|recovery)$/i;
const GAME = 'game_scarlett_master.exe';
function read(f) { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } }

export function portAt(exe) {
 const dir = path.dirname(exe), p = PORTS.find(p => p.exe.test(path.basename(exe)) && (!p.only || p.only(dir)));
 return p && {name: p.name, exe, dir, args: p.args || [], script: p.script && path.join(dir, p.script), problem: p.problem?.(dir) || ''};
}
export function drives() { return [...'CDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => l + ':\\').filter(d => fs.existsSync(d)); }
// Returns {ports, art}: art is the game folder that has the official images.
export function findPorts(roots = drives(), depth = 7) {
 const ports = [], art = [];
 const walk = (dir, left) => {
  let list; try { list = fs.readdirSync(dir, {withFileTypes: true}); } catch { return; }
  for (const e of list) {
   const full = path.join(dir, e.name);
   if (e.isDirectory()) { if (left && !SKIP.test(e.name)) walk(full, left - 1); }
   else if (/\.exe$/i.test(e.name)) {
    const p = portAt(full); if (p) ports.push(p);
    if (e.name.toLowerCase() === GAME && has(dir, 'xbs_splash.png')) art.push(dir);
   }
  }
 };
 for (const r of roots) walk(r, depth);
 const rank = p => (p.problem ? 100 : 0) + PORTS.findIndex(x => x.name === p.name);
 return {ports: ports.sort((a, b) => rank(a) - rank(b)), art: art[0] || ''};
}

const CATALOG = JSON.parse(fs.readFileSync(new URL('./achievements.json', import.meta.url), 'utf8'));
// Without a picture in lib/icons the game's own icon is shown, or an empty one before "add" has run.
const picture = f => { try { return 'data:image/png;base64,' + fs.readFileSync(new URL(f, import.meta.url), 'base64'); } catch { return ''; } };
const plain = picture('../art/icon.png') || 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
for (const a of CATALOG) a.icon = picture(`./icons/${a.id}.png`) || plain;
const roots = exe => [path.dirname(exe), path.dirname(path.dirname(exe))];
// LMB writes achievements.json itself. Other ports need the SumoNoir Achievements mod, which writes progress.txt:
// beside the saves for larp and Vodka (both Vodka launchers share one config), otherwise in one folder for all other ports.
function vodkaData() { const d = path.join(process.env.APPDATA || '', 'app.skuza.vodka'); try { return JSON.parse(read(path.join(d, 'launcher-config.json')).replace(/^\uFEFF/, '')).paths.dataDir || path.join(d, 'data'); } catch { return path.join(d, 'data'); } }
export function progressFile(exe) {
 const name = portAt(exe)?.name, own = roots(exe).flatMap(d => ['7952987A', '2053159A'].map(id => path.join(d, 'data', id, 'achievements.json')));
 const mod = name === 'larp' ? roots(exe).map(d => path.join(d, 'data', 'achievements', 'progress.txt')) : [...(/^Vodka/.test(name) ? [path.join(vodkaData(), 'achievements', 'progress.txt')] : []), path.join(process.env.LOCALAPPDATA || '', 'larp', 'achievements', 'progress.txt')];
 return (name === 'Larp More Better' ? own : mod).find(f => fs.existsSync(f)) || '';
}
// Shown beside a port that cannot record achievements. America's Launcher starts other ports, so it depends on the one picked there.
export function note(exe) {
 const name = portAt(exe)?.name, mod = roots(exe).some(d => has(d, 'mods', 'Achievements.dll'));
 if (name === 'Larp More Better' || name === "America's Launcher" || mod && (name !== 'larp' || fs.readFileSync(exe).includes('mods'))) return '';
 return 'No Achievements';
}
function entries(file) {
 const text = fs.readFileSync(file, 'utf8');
 if (file.endsWith('.txt')) return Object.fromEntries([...text.matchAll(/^\s*(\d+)[ \t]+(\d+)(?:[ \t]+(\d+))?\s*$/gm)].map(m => [m[1], {percent: +m[2], unlocked_at: +m[3]}]));
 const j = JSON.parse(text); if (j.schema !== 1) throw Error('Unknown achievements.json version: ' + j.schema); return j.entries || {};
}
// One list for all ports together: unlocked in any of them counts, with the earliest known date.
export function achievements(exes) {
 const all = [...new Set(exes.map(progressFile).filter(Boolean))].map(entries);
 return CATALOG.map(a => {
  const found = all.map(e => e[a.id]).filter(Boolean), done = found.filter(e => e.percent >= 100).sort((x, y) => (x.unlocked_at || Infinity) - (y.unlocked_at || Infinity))[0];
  return {...a, percent: Math.max(0, ...found.map(e => Number(e.percent) || 0)), unlocked: !!done, at: Number(done?.unlocked_at) || 0, imported: !!done?.imported};
 });
}
// Unlocks that deserve a popup: not seen before, earned in the last 5 minutes, not imported from an old save.
export function freshUnlocks(list, seen, now = Date.now() / 1000) {
 const out = list.filter(a => a.unlocked && !seen.has(a.id) && !a.imported && now - a.at < 300);
 for (const a of list) if (a.unlocked) seen.add(a.id);
 return out.length > 3 ? [] : out; // many at once is an old save being read in, not play
}
