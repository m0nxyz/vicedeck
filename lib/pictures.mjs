// Gets the pictures from their sources, so no official ones have to ship with this tool.
import fs from 'node:fs';
import path from 'node:path';

export const TROPHIES = 'https://psnprofiles.com/trophies/43531-grand-theft-auto-vi';
// Fixed files from https://www.steamgriddb.com/game/5309313, with the people who shared them. Change a line to use another one.
const FILES = [
 {name: 'cover.png', by: 'nativecoruscant', url: 'https://cdn2.steamgriddb.com/grid/a55e72542860596de2ef8c0d847b6f03.png'},
 {name: 'hero.png', by: 'r_dsgnd', url: 'https://cdn2.steamgriddb.com/hero/648ccfeeecdd575d6c605a8acc6249c7.png'},
 {name: 'logo.png', by: 'r_dsgnd', url: 'https://cdn2.steamgriddb.com/logo/87dda7c05df2a2973a727719a46b246a.png'},
 {name: 'wide.png', by: 'mipai', url: 'https://cdn2.steamgriddb.com/grid/0d69b105184c74ce0fdf62f42c5ea275.png'},
];
// The parody look, in its original sizes: scripts/parody.ps1 fits them to Steam.
export const PARODY = [
 {name: 'cover', url: 'https://cdn.imgchest.com/files/54e677729343.jpg'},
 {name: 'hero', url: 'https://cdn.imgchest.com/files/edec52c4cc80.webp'},
 {name: 'logo', url: 'https://cdn.imgchest.com/files/97b4f553cd29.webp'},
 {name: 'wide', url: 'https://cdn.imgchest.com/files/ea7801a19125.jpg'},
];
const isPicture = b => pngWidth(b) > 0 || b.length > 12 && (b.readUInt16BE(0) === 0xffd8 || b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP');
const pngWidth = b => b.length > 24 && b.readUInt32BE(0) === 0x89504e47 ? b.readUInt32BE(16) : 0;

// Saves cover, banner, logo and wide cover. Files are only replaced once the new one has arrived in full.
export async function download(dir, files = FILES, get = fetch) {
 fs.mkdirSync(dir, {recursive: true}); const failed = [];
 for (const f of files) {
  try {
   const r = await get(f.url, {signal: AbortSignal.timeout(60000)}); if (!r.ok) throw Error('the site answered ' + r.status);
   const b = Buffer.from(await r.arrayBuffer()); if (f.by ? !pngWidth(b) : !isPicture(b)) throw Error('it is not a picture');
   fs.writeFileSync(path.join(dir, f.name), b); if (f.name === 'hero.png') fs.rmSync(path.join(dir, 'hero.jpg'), {force: true});
   console.log(`  ${f.name}${f.by ? `, shared by ${f.by} on SteamGridDB` : ''}`);
  } catch (e) { failed.push(f.name); console.log(`  ${f.name} could not be downloaded: ${e.message}`); }
 }
 return failed;
}

// The newest saved copy of the trophy page in these folders.
export function findPage(dirs) {
 return dirs.flatMap(d => { try { return fs.readdirSync(d).filter(n => /\.html?$/i.test(n) && /PSNProfiles/i.test(n)).map(n => path.join(d, n)); } catch { return []; } })
  .filter(f => fs.readFileSync(f, 'utf8').includes('/43531-grand-theft-auto-vi/')).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0] || '';
}

// Copies the trophy pictures out of the saved page. Trophy 1 there is the platinum, so achievement 1 is trophy 2. Returns the missing numbers.
export function importIcons(page, dir, count = 54) {
 const html = fs.readFileSync(page, 'utf8'), home = path.dirname(page), best = new Map();
 for (const [, n, body] of html.matchAll(/<a\b[^>]*href="[^"]*\/43531-grand-theft-auto-vi\/(\d+)-[^"]*"[^>]*>([\s\S]*?)<\/a>/g)) {
  const id = n - 1; if (id < 1 || id > count) continue;
  for (const [, list] of body.matchAll(/\bsrc(?:set)?="([^"]+)"/g)) for (const part of list.replaceAll('&amp;', '&').split(/,\s+/)) {
   let name = part.trim().replace(/\s+[\d.]+[xw]$/, ''); try { name = decodeURIComponent(name); } catch {}
   const file = path.resolve(home, name); if (/^\w+:/.test(name) || !file.startsWith(home + path.sep) || !fs.existsSync(file)) continue; // only files saved with the page
   const data = fs.readFileSync(file), width = pngWidth(data); if (width > (best.get(id)?.width || 0)) best.set(id, {width, data});
  }
 }
 if (best.size) fs.mkdirSync(dir, {recursive: true});
 for (const [id, {data}] of best) fs.writeFileSync(path.join(dir, id + '.png'), data);
 return Array.from({length: count}, (_, i) => i + 1).filter(i => !best.has(i));
}
