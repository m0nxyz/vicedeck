// Runs inside Steam's library window: gives each GTA VI shortcut the same page parts as a normal Steam game.
// Steam's class names change with every update, so parts are found by structure and styled here.
(games => {
 window.__GTA6_CLEAN__?.();
 const L = window.opener?.LocalizationManager || window.LocalizationManager;
 const token = [L?.m_mapTokens, L?.m_mapFallbackTokens].map(m => m?.get('AppDetails_Shortcut_Explanation')).find(Boolean) || '';
 const phrase = token.split('%1$s').sort((a, b) => b.length - a.length)[0].trim();
 const h = (cls, text, tag = 'div') => { const e = document.createElement(tag); e.className = cls; if (text !== undefined) e.textContent = text; return e; };
 const put = (e, ...kids) => { e.append(...kids.filter(Boolean)); return e; };
 const style = h('gta6', `
.gta6-box{margin:6px 10px 10px;border-radius:2px;background:rgba(255,255,255,.035);box-shadow:0 0 12px rgba(0,0,0,.15);color:#fff;font-size:13px}
.gta6-top{padding:10px;margin-bottom:8px;color:#ccc;background:rgba(61,68,80,.35);box-shadow:1px 2px 12px 1px rgba(26,27,37,.25)}
.gta6-dim{color:#888}.gta6-bar{height:10px;margin-top:6px;border-radius:8px;background:#060a0e;overflow:hidden}.gta6-bar>div{height:100%;background:#1a9fff}
.gta6-in{padding:10px}.gta6-ico{width:48px;height:48px;flex:none;display:block;box-shadow:0 0 3px rgba(0,0,0,.33)}.gta6-off{filter:grayscale(1) brightness(.85)}
.gta6-row{display:flex;align-items:center;gap:9px;margin-bottom:8px}.gta6-t{font-size:14px;line-height:16px;color:rgba(255,255,255,.88)}.gta6-d{font-size:13px;line-height:16px;color:rgba(255,255,255,.5)}
.gta6-strip{display:flex;gap:4px;margin-bottom:10px;overflow:clip;overflow-clip-margin:10px}.gta6-more{width:46px;height:46px;flex:none;border:1px solid #48505e;background:none;color:#f1f2f3;font:700 15px/46px inherit;text-align:center;padding:0;cursor:pointer}
.gta6-link{display:block;margin-left:auto;padding:6px 0;border:0;background:none;color:#8c9193;font:inherit;font-size:13px;cursor:pointer}.gta6-link:hover,.gta6-more:hover{color:#fff}
.gta6-note{color:#8c8d8d;line-height:18px;margin-bottom:8px}.gta6-sec{margin-bottom:26px;padding:0 10px;display:flow-root}.gta6-h{font-size:14px;letter-spacing:1px;text-transform:uppercase;color:#94a1a6;display:flex;align-items:center;gap:10px;margin:0 0 10px;font-weight:400}.gta6-h:after{content:"";flex:1;height:1px;background:rgba(255,255,255,.1)}
.gta6-act{display:flex;align-items:center;gap:12px;padding:12px;margin-bottom:12px;background:rgba(255,255,255,.035)}
.gta6-stat{display:flex;align-items:center;gap:5px;height:46px;margin:0 11px;flex:none;color:rgba(255,255,255,.4)}.gta6-stat svg{width:26px;height:26px}.gta6-stat b{display:block;font-weight:400;font-size:14px;line-height:16px;letter-spacing:1px;text-transform:uppercase;color:rgba(255,255,255,.52);white-space:nowrap}.gta6-stat i{font-style:normal;font-size:13px;line-height:19px;color:rgba(255,255,255,.32)}.gta6-stat .gta6-bar{height:4px;margin:0 0 0 6px;flex:1;min-width:50px;background:#151619}.gta6-stat .gta6-bar>div{background:#2d73ff}
.gta6-veil{position:fixed;z-index:1000;backdrop-filter:blur(5px) brightness(.65) saturate(.7);display:flex;justify-content:center;padding:20px 16px;box-sizing:border-box}
.gta6-dlg{position:relative;width:100%;max-width:1200px;background:#171d25;border-radius:4px;box-shadow:0 0 32px #000;color:#f1f2f3;container-type:inline-size}.gta6-dlg:focus{outline:none}
.gta6-scroll{position:absolute;inset:0;overflow-y:auto;padding:40px 4px 16px 16px;box-sizing:border-box;scrollbar-gutter:stable}.gta6-clip{position:absolute;inset:0;border-radius:4px;overflow:hidden}.gta6-back{position:absolute;inset:0 0 auto;aspect-ratio:730/235;border-radius:4px 4px 0 0;overflow:hidden}.gta6-back:before{content:"";position:absolute;inset:0;background:var(--art) 0 0/100% 100%}.gta6-back:after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.1),#171d25)}
.gta6-x{position:absolute;right:-11px;top:-11px;z-index:2;width:50px;height:50px;border-radius:50%;border:1px solid #63636d;background:#44444b;color:#acb2b8;box-shadow:0 3px 32px #000;padding:8px;box-sizing:border-box;cursor:pointer}.gta6-x svg{display:block;width:32px;height:32px}.gta6-x:hover{color:#fff}
.gta6-head{display:flex;gap:16px;align-items:center;margin-bottom:16px}.gta6-cover{width:146px;height:219px;object-fit:cover;flex:none}.gta6-head>div{flex:1;min-width:0}.gta6-head h1{font-size:24px;line-height:30px;font-weight:700;margin:0 0 4px;color:#f1f2f3}.gta6-meta{font-size:13px;line-height:17px;color:#d6d9dc}.gta6-meta span+span{border-left:1px solid #636b74;margin-left:8px;padding-left:8px}.gta6-prog{margin-top:16px;padding:16px;background:rgba(25,29,37,.5);font-size:16px;line-height:19px}.gta6-prog .gta6-dim{color:#9a9fa5}
.gta6-ports{display:flex;align-items:center;justify-content:space-between;padding:16px;background:#191d25;color:#d6d9dc;font-size:13px}.gta6-ports b{font-weight:400;color:#f1f2f3}.gta6-ports button{height:36px;padding:0 8px;border:0;border-radius:2px;background:#3d4450;color:#f1f2f3;font:inherit;cursor:pointer}.gta6-ports button:hover{background:#4b5463}
.gta6-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin:16px 0}.gta6-tools label{display:flex;align-items:center;gap:8px;font-size:13px;line-height:17px;cursor:pointer}.gta6-tools input[type=checkbox]{appearance:none;width:38px;height:22px;margin:0;border-radius:11px;background:#3d4450 linear-gradient(#1a9fff,#1a9fff) -38px 0/38px 22px no-repeat;transition:background-position .2s ease-out;cursor:pointer}.gta6-tools input[type=checkbox]:checked{background-position:0 0}.gta6-tools input[type=checkbox]:hover{outline:4px solid #fff3}.gta6-tools input[type=checkbox]:focus{outline:4px solid #fff6}.gta6-tools input[type=checkbox]:before{content:"";display:block;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .2s cubic-bezier(.1,.12,.53,1.72)}.gta6-tools input[type=checkbox]:checked:before{transform:translateX(16px)}
.gta6-pick{position:relative;display:flex;align-items:center;gap:8px;height:36px;padding:0 8px;box-sizing:border-box;border-radius:2px;color:#acb2b8;font-size:13px;line-height:17px;cursor:pointer;transition:background-color .2s ease-in-out}.gta6-pick:hover,.gta6-pick:focus-within{background:rgba(35,38,46,.5)}.gta6-pick.gta6-set{box-shadow:inset 0 0 0 1px #3b9eff}.gta6-pick button{display:flex;align-items:center;gap:8px;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.gta6-pick button span{color:#f1f2f3}.gta6-pick svg{width:13px;height:13px;flex:none}.gta6-pick .gta6-dir svg{width:16px;height:16px}.gta6-pick .gta6-dir:hover{color:#56abff}.gta6-dir.gta6-up svg{transform:scaleY(-1)}
.gta6-menu{position:absolute;z-index:2;right:0;top:38px;min-width:100%;white-space:nowrap;border-radius:2px;overflow:hidden;background:#3d4450;filter:drop-shadow(4px 6px 4px #0003)}.gta6-menu div{padding:8px 12px;font-size:12px;color:#d6d9dc}.gta6-menu [aria-selected=true]{background:#48505e}.gta6-menu div:focus{background:#48505e;color:#fff;outline:0}.gta6-menu hr{height:1px;margin:0;border:0;background:#9a9fa5}
.gta6-find{display:flex;align-items:center;width:202px;height:36px;padding:0 12px;box-sizing:border-box;border-radius:2px;background:#060a0e;box-shadow:inset 2px 2px 4px rgba(0,0,0,.25);color:#e3e3e3}.gta6-find input{flex:1;min-width:0;border:0;outline:0;background:none;color:inherit;font:inherit;font-size:13px}.gta6-find input::placeholder{font-style:italic;color:#e3e3e3;opacity:.8}.gta6-find svg{display:block;width:13px;height:13px;flex:none}.gta6-find button{padding:6px;margin:-6px;border:0;background:none;color:inherit;cursor:pointer}.gta6-find.gta6-set{outline:1px solid #1a9fff;outline-offset:-1px}.gta6-find:focus-within{outline:1px solid #1a9fff}
.gta6-space{flex:1}@container (max-width:850px){.gta6-cover{width:30px;height:30px;margin-left:8px;align-self:flex-start}.gta6-head{flex-wrap:wrap}.gta6-head h1{font-size:18px;line-height:23px}.gta6-meta{font-size:12px;line-height:16px}.gta6-prog{flex:1 0 100%!important;margin:0;padding:12px;font-size:15px;line-height:17px;box-sizing:border-box}.gta6-find{width:100%}}
.gta6-dlg :focus-visible{outline:2px solid #1a9fff}.gta6-find :focus-visible{outline:0}
.gta6-g{padding:16px 8px 0;margin-bottom:2px;font-size:13px;line-height:17px;font-weight:700;text-transform:uppercase;color:#9a9fa5}.gta6-item{display:flex;align-items:center;gap:8px;margin:0 8px;padding:12px 12px 12px 8px;border-bottom:1px solid #2d323d;font-size:13px}.gta6-item .gta6-ico{width:54px;height:54px}.gta6-item .gta6-t{font-size:15px;line-height:20px;margin-bottom:4px;font-weight:700;color:#f1f2f3}.gta6-item .gta6-d{font-size:13px;line-height:17px;color:#d6d9dc}.gta6-when{margin-left:auto;text-align:right;flex:none;color:#9a9fa5;font-size:13px;line-height:17px}
.gta6-gold{color:#e5b143;float:right;font-size:16px}
.gta6-when .gta6-bar{width:200px;height:8px;margin-top:4px}
.gta6-pct{display:flex;align-items:center;margin-left:-8px;color:#acb2b8;font-size:24px;line-height:35px;font-weight:700}.gta6-pct.gta6-gold{float:none;font-size:24px}.gta6-pct svg{width:24px;height:24px;max-width:0;margin:0;flex:none;opacity:0;transform:scale(1.6);transition:max-width linear calc(.3s + var(--d,0s)),margin linear calc(.3s + var(--d,0s)),transform .1s linear calc(.2s + var(--d,0s)),opacity .1s linear calc(.2s + var(--d,0s))}.gta6-pct span{max-width:0;overflow:hidden;transition:max-width .2s linear var(--d,0s)}.gta6-glob .gta6-pct{margin-left:0}.gta6-glob .gta6-pct svg{max-width:3em;margin:5px;opacity:1;transform:none;transition-delay:var(--d,0s)}.gta6-glob .gta6-pct span{max-width:7em;transition-delay:calc(.1s + var(--d,0s))}.gta6-pct.gta6-gold svg{filter:drop-shadow(0 0 4px #e5b14380)}
.gta6-pin{width:20px;height:20px;flex:none;box-sizing:border-box;padding:0;border:2px solid #3d4450;border-radius:2px;background:none;color:#1a9fff;cursor:pointer}.gta6-pin:hover{background:#3d445080}.gta6-pin svg{display:block;width:16px;height:16px}.gta6-pin.gta6-none{visibility:hidden}.gta6-drag{width:21.6px;height:21.6px;flex:none;color:#8b929a}
.gta6-pinned{margin:24px 0 28px;padding:16px 0 0;outline:1px solid #23262e}.gta6-pinned .gta6-g{padding-top:0;margin-bottom:0;line-height:20px}.gta6-pinned p{margin:8px 8px 0;padding-bottom:16px;color:#9a9fa5;font-size:13px;line-height:17px}.gta6-pinned .gta6-item{margin-bottom:4px;cursor:grab;transition:filter .2s ease-in-out,box-shadow .2s ease-in-out}.gta6-pinned .gta6-item:last-child{border-bottom:0;margin-bottom:0}.gta6-pinned .gta6-item:hover,.gta6-pinned .gta6-item:focus-within{position:relative;z-index:1;filter:brightness(1.2);box-shadow:0 0 8px 4px #00000080}.gta6-pinned .gta6-item:hover .gta6-drag{color:#f1f2f3}.gta6-pinned .gta6-held{background:#23262e;opacity:.5}
.gta6-line{height:1px;margin:8px 8px 0;background:#2d323d}.gta6-out{display:flex;align-items:center;gap:8px;width:calc(100% - 16px);margin:0 8px;padding:12px 8px;border:0;background:#23262e;color:#f1f2f3;font:inherit;font-size:13px;line-height:17px;text-align:left;cursor:pointer}.gta6-out svg{width:27px;height:27px;flex:none;color:#acb2b8}.gta6-out span:last-child{margin-left:auto;opacity:0;transition:opacity .4s ease-in-out}.gta6-out:hover span:last-child,.gta6-out:focus-visible span:last-child{opacity:1;transition-duration:.2s}
.LowPerfMode .gta6-dlg *{transition:none}@media (prefers-reduced-motion:reduce){.gta6-dlg *{transition:none!important}}
.gta6-q{width:54px;height:54px;flex:none;background:linear-gradient(90deg,#3b414a,#2c3138 95%);color:#cacbcd;font-size:32px;line-height:54px;text-align:center;box-shadow:0 0 3px rgba(0,0,0,.33)}.gta6-hid{width:calc(100% - 16px);background:none;border-width:0 0 1px;color:inherit;font:inherit;text-align:left;cursor:pointer;box-sizing:border-box}.gta6-hide{position:relative;flex:1;height:54px;display:flex;flex-direction:column;justify-content:center;margin-right:8px}
.gta6-over{position:absolute;inset:0;display:flex;align-items:center;padding-left:8px;background:#23262e;color:#f1f2f3;font-size:13px;line-height:17px;opacity:0;transition:opacity .4s ease-in-out}.gta6-hid:hover .gta6-over,.gta6-hid:focus-visible .gta6-over{opacity:1;transition-duration:.2s}
.gta6-all{padding:0 0 8px;margin-top:14px}.gta6-all>div{display:flex;align-items:center;gap:8px;flex:1;padding:12px 8px;background:#23262e}.gta6-all .gta6-t{margin:0}.gta6-all .gta6-hide{height:auto;margin:0}.gta6-all .gta6-over{top:20px;padding:0}
.gta6-rare{position:relative}.gta6-rare img{position:relative;display:block;width:100%;height:100%;box-shadow:0 0 2px 1px #ffb84e99,0 0 16px 1px #ffb84e66}.gta6-rays,.gta6-rays div{position:absolute;inset:-20%;overflow:hidden;pointer-events:none;mask:url(https://steamloopback.host/images/square_mask.png) 0 0/100%}.gta6-rays div{mask-image:url(https://steamloopback.host/images/star_mask.png);animation:gta6-turn 18s linear infinite reverse}.gta6-rays div div{inset:-10px;mask:none;mix-blend-mode:overlay;animation:gta6-turn 6s linear infinite;background:repeating-conic-gradient(#ffd9002d 0%,#ffb84e00 6%,#ffd9002d 10%,#ffb84e 26%,#ffd9002d 35%,#ffb84e 40%,#ffd9002d 60%,#ffb84e 82%,#ffd9002d 100%)}.LowPerfMode .gta6-rays div{animation:none}@keyframes gta6-turn{to{transform:rotate(1turn)}}
.gta6-links{display:flex;gap:44px;margin:0 20px;padding:10px 22px 11px;background:rgba(255,255,255,.025);border-top:1px solid rgba(255,255,255,.06)}.gta6-links button{border:0;padding:0;background:none;color:rgba(255,255,255,.32);font:inherit;font-size:13px;line-height:16px;cursor:pointer}.gta6-links button:hover{color:#fff}
.gta6-info{display:flex;gap:16px;margin:0 20px 10px;padding:8px;background:rgba(0,0,0,.18);color:#8b929a;font-size:14px;line-height:19px}.gta6-info img{width:106px;height:158px;object-fit:cover;flex:none}.gta6-info>div{margin-top:8px}.gta6-info>div:nth-of-type(1){flex:0 1 550px}.gta6-info>div:nth-of-type(2){flex:1;margin-left:8%}.gta6-info>div>div{margin-bottom:6px}.gta6-info b{color:#fff;font-weight:700}
.gta6-small .gta6-stat{height:32px}.gta6-small .gta6-stat b{font-size:13px;line-height:15px}.gta6-small .gta6-stat i{font-size:12px;line-height:14px}
.gta6-more2{background:#01a75b;width:25px;align-self:stretch;margin-left:3px;border:0;border-radius:2px;padding:0;color:#fff;font-size:10px;cursor:pointer;flex:none}.gta6-more2:hover{filter:brightness(1.15)}
.gta6-blur{position:absolute;left:0;top:0;width:100%;overflow:hidden;pointer-events:none}.gta6-blur img{display:block;width:100%;height:100%;object-fit:fill}
.gta6-ask{backdrop-filter:none;background:rgba(0,0,0,.25)}.gta6-ask .gta6-dlg{align-self:center;flex:none;width:476px;max-width:100%;max-height:100%;overflow-y:auto;container-type:normal;padding:5px;box-sizing:border-box;border-radius:0;background:radial-gradient(circle at 0 0,rgba(74,81,92,.4),rgba(75,81,92,0) 60%) #25282e;box-shadow:0 8px 38px 5px rgba(0,0,0,.75);font-weight:300}
.gta6-ask .gta6-dlg:focus{outline:0}
.gta6-ask h1{font-size:22px;line-height:28px;font-weight:700;margin:16px 34px 0 12px;color:#fff}.gta6-in2{padding:14px 14px 0}.gta6-ask h2{font-size:12px;line-height:19px;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin:4px 0;color:#dcdedf}
.gta6-opts{min-height:193px;box-sizing:border-box;padding:10px 24px 10px 10px;background:#23262e;border:1px solid rgba(14,20,27,.5);border-radius:2px;box-shadow:inset 0 0 6px rgba(0,0,0,.3)}.gta6-opts label{display:flex;align-items:center;gap:8px;height:39px;box-sizing:border-box;margin:3px 3px 6px;padding:10px 8px 10px 12px;background:rgba(61,68,80,.5);color:#fff;font-size:13px;cursor:pointer}.gta6-opts label:last-child{margin-bottom:3px}.gta6-opts label:hover{background:rgba(61,68,80,.9)}.gta6-opts input{width:13px;height:13px;margin:0}
.gta6-always{display:flex;align-items:center;gap:8px;margin:6px 0 16px;padding:4px;color:#dcdedf;font-size:14px;line-height:20px;cursor:pointer}.gta6-always input{appearance:none;width:22px;height:22px;margin:0;border-radius:2px;background:rgba(0,0,0,.267);box-shadow:inset 1px .5px 3px rgba(1,1,1,.4);cursor:pointer}.gta6-always input:checked{background:rgba(0,0,0,.267) center/18px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cpath d='M206.500 45.250L95 210.750l-45.500-63' fill='none' stroke='%231a9fff' stroke-width='28'/%3E%3C/svg%3E") no-repeat}
.gta6-foot{font-size:13px;line-height:19px;color:#b8bcbf;margin:0 0 4px}.gta6-btns{display:flex;justify-content:flex-end;padding-right:10px}.gta6-btns button{width:96px;height:36px;margin:10px;padding:8px;border:0;border-radius:2px;color:#fff;background:#3d4450;font:inherit;font-size:14px;letter-spacing:.42px;cursor:pointer}.gta6-btns button:first-child{background:#1a9fff}.gta6-btns button:hover{filter:brightness(1.15)}
.gta6-shut{position:absolute;right:0;top:0;width:32px;height:32px;padding:8px;border:0;background:none;color:#969696;cursor:pointer}.gta6-shut svg{display:block;width:16px;height:16px}.gta6-shut:hover{color:#fff}
.gta6-ask :focus-visible,.gta6-more2:focus-visible,.gta6-links :focus-visible{outline:2px solid #fff}`, 'style');
 document.head.append(style);
 const day = (t, o = {month: 'short', day: 'numeric'}) => new Date(t * 1000).toLocaleString('en-US', o);
 const full = t => day(t, {month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'});
 const time = s => s < 3600 ? Math.round(s / 60) + ' minutes' : (s / 3600).toFixed(1) + ' hours';
 const icon = (a, shown) => { const glow = a.unlocked && rare(a), e = h(glow ? '' : 'gta6-ico' + (a.unlocked ? '' : ' gta6-off'), undefined, 'img'); e.src = a.icon; e.alt = e.title = secret(a) && shown !== true ? 'Hidden achievement' : a.title; return glow ? put(h('gta6-ico gta6-rare'), put(h('gta6-rays'), put(h(''), h(''))), e) : e; };
 const rare = a => a.rarity < 10; // Steam's own limit. The numbers are from PS5 players, see NOTICE.
 const secret = a => a.hidden && !a.unlocked;
 const bar = pct => { const b = h('gta6-bar'), i = h(''); i.style.width = pct + '%'; b.append(i); return b; };
 const words = a => put(h(''), h('gta6-t', a.title), h('gta6-d', a.description));
 const split = g => ({on: g.list.filter(a => a.unlocked).sort((a, b) => b.at - a.at || a.id - b.id), off: g.list.filter(a => !a.unlocked).sort((a, b) => pins.has(b.id) - pins.has(a.id) || a.hidden - b.hidden || b.rarity - a.rarity)});
 const pct = g => Math.round(split(g).on.length / g.list.length * 100);
 const run = Date.now(); let hidden = [], close = null;

 function strip(list, width, g) {
  const fit = Math.max(1, Math.floor((width + 4) / 52)), shown = list.length > fit ? list.slice(0, fit - 1) : list, s = put(h('gta6-strip'), ...shown.map(a => icon(a)));
  if (shown.length < list.length) { const m = h('gta6-more', '+' + (list.length - shown.length), 'button'); m.onclick = () => dialog(g); s.append(m); }
  return s;
 }
 function sidebar(g, width) {
  const {on, off} = split(g), box = h('gta6-box'), inside = h('gta6-in'), link = h('gta6-link', 'View My Achievements', 'button'), top = h('', `You've unlocked ${on.length}/${g.list.length} `);
  top.append(h('gta6-dim', `(${pct(g)}%)`, 'span')); link.onclick = () => dialog(g);
  if (on.length) inside.append(put(h('gta6-row'), icon(on[0]), words(on[0])));
  if (on.length > 1) inside.append(strip(on.slice(1), width, g));
  if (off.length) inside.append(h('gta6-note', 'Locked Achievements'), strip(off, width, g));
  return put(box, put(h('gta6-top'), top, bar(pct(g))), put(inside, link));
 }
 function activity(g) {
  const s = h('gta6 gta6-sec'), {on} = split(g); let last = ''; s.append(h('gta6-h', 'Activity'));
  if (!on.length) s.append(put(h('gta6-act'), h('gta6-d', 'No activity yet. Achievements you unlock will show up here.')));
  for (const a of on.slice(0, 10)) { const d = a.at > 1 ? day(a.at, {month: 'long', day: 'numeric'}) : 'Earlier'; if (d !== last) s.append(h('gta6-h', last = d)); s.append(put(h('gta6-act'), icon(a), words(a))); }
  return s;
 }
 const SVG = {medal: '<svg viewBox="0 0 36 36"><defs></defs><g fill="currentColor"><path d="M9.64304 9.49988L6.39294 12.8055L9.64304 16.1112V20.8333H14.2858L18.0001 24.6111L21.7143 20.8333H26.3573V16.111L29.6072 12.8055L26.3573 9.50012V4.77777H21.7143L18.0001 1L14.2858 4.77777H9.64304V9.49988ZM22.6432 12.8056C22.6432 15.4136 20.5645 17.5278 18.0004 17.5278C15.4362 17.5278 13.3575 15.4136 13.3575 12.8056C13.3575 10.1976 15.4362 8.08334 18.0004 8.08334C20.5645 8.08334 22.6432 10.1976 22.6432 12.8056Z"></path><path d="M5 30.2778L8.25 24.6111H12.4286L15.6786 27.9167L11.5 35L9.17857 30.2778H5Z"></path><path d="M30.9999 30.2778L27.7499 24.6111H23.5713L20.3213 27.9167L24.4999 35L26.8213 30.2778H30.9999Z"></path></g></svg>'};
 // Last Played and Play Time are left to Steam, which shows them itself once the game was played.
 function stats(g) {
  const s = h('gta6 gta6-stats'), stat = (name, value, svg, extra) => { const e = h('gta6-stat'), line = put(h(''), h('', value, 'i'), extra); line.style.cssText = 'display:flex;align-items:center'; if (svg) e.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor">${SVG[svg]}</svg>`; return put(e, put(h(''), h('', name, 'b'), line)); };
  s.style.cssText = 'display:flex;overflow:hidden';
  return put(s, stat('Achievements', `${split(g).on.length}/${g.list.length}`, 'medal', bar(pct(g))));
 }
 const LINKS = [['Official Site', 'https://www.rockstargames.com/VI'], ['News', 'https://www.rockstargames.com/newswire'], ['Trophy Guide', 'https://psnprofiles.com/trophies/43531-grand-theft-auto-vi'], ['PC Ports', 'https://portwatch-vi.xyz/'], ['Support', 'https://support.rockstargames.com/']];
 function links() { return put(h('gta6 gta6-links'), ...LINKS.map(([name, url]) => { const b = h('', name, 'button'); b.onclick = () => main.SteamClient.System.OpenInSystemBrowser(url); return b; })); }
 let infoOpen = false;
 function info(g) {
  const e = h('gta6 gta6-info'), facts = h(''), art = h('', undefined, 'img'); e.style.display = infoOpen ? '' : 'none'; art.src = g.cover; art.alt = '';
  for (const [k, v] of [['Developer', 'Rockstar Games'], ['Publisher', 'Rockstar Games'], ['Release Date', 'Nov 19, 2026'], ['PC ports', g.ports.map(p => p.name).join(', ')]]) facts.append(put(h('', k + ': '), h('', v, 'b')));
  return put(e, g.cover && art, h('', 'Jason and Lucia have to rely on each other to make it out of Leonida alive. Started here through an unofficial PC port: this page comes from the GTA VI to Steam tool, not from Rockstar or Valve.'), facts, h('', 'Single-Player'));
 }
 const DRAW = {x: '<path d="M8 8l20 20M28 8L8 28" stroke="currentColor" stroke-width="2.500"/>', sort: '<path fill="currentColor" d="M29 12H17.056V16H29V12ZM34 5H17.056V9H34V5ZM14.135 23.397L18.750 19.250 21.945 22.639 11.876 32.046 2 22.639 5.195 19.250 9.617 23.397V5H14.135Z"/>', find: '<path fill="currentColor" d="M27.500 24C29.497 21.128 30.347 17.613 29.882 14.146 29.417 10.679 27.672 7.512 24.988 5.268 22.305 3.023 18.879 1.865 15.385 2.020 11.890 2.176 8.580 3.633 6.107 6.107 3.633 8.580 2.176 11.890 2.020 15.385 1.865 18.879 3.023 22.305 5.268 24.988 7.512 27.672 10.679 29.417 14.146 29.882 17.613 30.347 21.128 29.497 24 27.500L30.260 33.770 33.800 30.230ZM16 25A9 9 0 1 1 16 7 9 9 0 0 1 16 25Z"/>', clear: '<path fill="currentColor" d="M32.120 7.409L28.590 3.879 18 14.459 7.410 3.879 3.880 7.409 14.460 17.999 3.880 28.589 7.410 32.119 18 21.539 28.590 32.119 32.120 28.589 21.540 17.999Z"/>', down: '<path fill="currentColor" d="M9.262 12.420L18.011 21.965 26.761 12.420C27.640 11.460 29.061 11.460 29.940 12.420 30.820 13.379 30.820 14.929 29.940 15.888L19.590 27.180C18.710 28.140 17.290 28.140 16.410 27.180L6.060 15.888C5.180 14.929 5.180 13.379 6.060 12.420 6.939 11.485 8.382 11.460 9.262 12.420Z"/>', pin: '<path fill="currentColor" d="M18 34L20.360 23H28C27.998 21.246 27.535 19.524 26.658 18.006 25.780 16.488 24.519 15.227 23 14.350V6H26V2H10V6H13V14.350C11.481 15.227 10.220 16.488 9.342 18.006 8.465 19.524 8.002 21.246 8 23H15.640Z"/>', drag: '<path fill="currentColor" d="M34 10H2V6H34ZM34 16H2V20H34ZM34 26H2V30H34Z"/>', filter: '<path fill="currentColor" d="M34 7V11H2V7ZM6 20H30V16H6ZM10 29H26V25H10Z"/>', globe: '<path fill="currentColor" d="M18 3C15.0333 3 12.1332 3.87973 9.66645 5.52796C7.19972 7.17618 5.27713 9.51886 4.14181 12.2597C3.0065 15.0006 2.70945 18.0166 3.28823 20.9264C3.86701 23.8361 5.29562 26.5088 7.3934 28.6066C9.49119 30.7044 12.1639 32.133 15.0737 32.7118C17.9834 33.2906 20.9994 32.9935 23.7403 31.8582C26.4811 30.7229 28.8238 28.8003 30.472 26.3336C32.1203 23.8668 33 20.9667 33 18C33 16.0302 32.612 14.0796 31.8582 12.2597C31.1044 10.4399 29.9995 8.78628 28.6066 7.3934C27.2137 6.00052 25.5601 4.89563 23.7403 4.14181C21.9204 3.38799 19.9698 3 18 3ZM28.82 16.1H24.35C24.2655 13.4171 23.8112 10.7587 23 8.2C24.5154 8.97652 25.8298 10.0942 26.8397 11.4651C27.8496 12.836 28.5275 14.4226 28.82 16.1ZM18.09 29H17.91C17.16 28.35 15.73 25.29 15.45 19.9H20.55C20.27 25.29 18.84 28.35 18.09 29ZM15.45 16.1C15.73 10.71 17.16 7.65 17.91 7H18.09C18.84 7.65 20.27 10.71 20.55 16.1H15.45ZM13 8.2C12.1752 10.7568 11.7075 13.4152 11.61 16.1H7.18001C7.47249 14.4226 8.15039 12.836 9.16033 11.4651C10.1703 10.0942 11.4847 8.97652 13 8.2ZM7.18001 19.9H11.65C11.7345 22.5829 12.1888 25.2413 13 27.8C11.4847 27.0235 10.1703 25.9058 9.16033 24.5349C8.15039 23.164 7.47249 21.5774 7.18001 19.9ZM23 27.8C23.8248 25.2432 24.2925 22.5848 24.39 19.9H28.86C28.5633 21.5812 27.8793 23.1703 26.8622 24.5415C25.8451 25.9126 24.5228 27.0282 23 27.8Z"/>'};
 const draw = name => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('viewBox', '0 0 36 36'); e.innerHTML = DRAW[name]; return e; };
 // Pinned achievements come first in the locked list, here and on the page.
 const pins = new Set(JSON.parse(localStorage.getItem('gta6-pins') || '[]'));
 // Steam's browser cannot restyle a <select>, so this is a copy of Steam's own drop-down menu.
 function menu(title, names, done, before) {
  const box = h('gta6-pick'), text = h('', names[0], 'span'), open = put(h('', undefined, 'button'), text, draw('down')); let now = 0, list = null;
  const shut = focus => { const old = list; list = null; old?.remove(); open.setAttribute('aria-expanded', 'false'); if (focus) open.focus(); };
  const choose = i => { shut(true); if (i === now) return; now = i; text.textContent = names[i]; done(i, box); };
  const show = () => {
   list = h('gta6-menu'); list.setAttribute('role', 'listbox'); open.setAttribute('aria-expanded', 'true');
   const all = names.map((n, i) => { const e = h('', n); e.tabIndex = -1; e.setAttribute('role', 'option'); e.setAttribute('aria-selected', i === now); e.onclick = () => choose(i); e.onmouseenter = () => e.focus(); return e; });
   list.append(...all); if (names.length > 2) all[0].after(h('', undefined, 'hr')); box.append(list); all[now].focus();
   list.onclick = e => e.stopPropagation();
   list.onkeydown = e => { const i = all.indexOf(document.activeElement), to = {ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: all.length - 1}[e.key]; if (to !== undefined) all[Math.max(0, Math.min(all.length - 1, to))].focus(); else if (e.key === 'Enter' || e.key === ' ') choose(i); else return; e.preventDefault(); };
  };
  open.setAttribute('role', 'combobox'); open.setAttribute('aria-haspopup', 'listbox'); open.setAttribute('aria-label', title); box.title = title; shut();
  open.onkeydown = e => { if (!list && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); show(); } };
  box.onclick = () => list ? shut(true) : show();
  box.addEventListener('focusout', e => { if (list && !box.contains(e.relatedTarget)) shut(); });
  return put(box, before, open);
 }
 function dialog(g) {
  close?.();
  const page = document.querySelector('.gta6-ach')?.closest('.gta6-page') || document.body, r = page.getBoundingClientRect();
  const veil = h('gta6 gta6-veil'), dlg = h('gta6-dlg'), x = put(h('gta6-x', undefined, 'button'), draw('x')), scroll = h('gta6-scroll'), back = h('gta6-back'), cover = h('gta6-cover', undefined, 'img'), list = h(''), find = h('', undefined, 'input'), {on, off} = split(g);
  const top = Math.max(0, r.top); veil.style.cssText = `left:${r.left}px;top:${top}px;width:${r.width}px;height:${Math.min(r.bottom, innerHeight) - top}px`;
  dlg.setAttribute('aria-label', g.name + ' achievements'); x.setAttribute('aria-label', 'Close');
  if (g.blur) back.style.setProperty('--art', `url("${g.blur}")`);
  cover.src = g.cover; cover.alt = ''; find.placeholder = 'Search...'; find.setAttribute('aria-label', 'Search achievements');
  let reveal = false, pinned = false, only = 0, rarity = 0, down = 1; const shown = new Set();
  const save = ids => { pins.clear(); ids.forEach(id => pins.add(id)); localStorage.setItem('gta6-pins', JSON.stringify(ids)); pinned = true; };
  const pin = (a, always) => {
   if (a.unlocked && !always) return h('gta6-pin gta6-none');
   const b = h('gta6-pin', undefined, 'button'), has = pins.has(a.id); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', has); b.setAttribute('aria-label', b.title = has ? 'Unpin Achievement' : 'Pin Achievement'); b.dataset.id = a.id; if (has) b.append(draw('pin'));
   b.onclick = e => {
    e.stopPropagation(); const y = b.getBoundingClientRect().top, listed = !b.closest('.gta6-pinned'); save(has ? [...pins].filter(id => id !== a.id) : [...pins, a.id]); fill();
    const next = [...list.querySelectorAll('.gta6-pin')].filter(e => +e.dataset.id === a.id).pop(); if (listed && next) scroll.scrollTop += next.getBoundingClientRect().top - y; next?.focus({preventScroll: true}); // the row stays under the mouse
   };
   return b;
  };
  const percent = a => { const p = put(h('gta6-pct' + (rare(a) ? ' gta6-gold' : '')), draw('globe'), h('', a.rarity.toFixed(1) + '%', 'span')); p.title = rare(a) ? 'Rare achievements have been unlocked by less than 10% of players' : a.rarity + '% of PS5 players have this achievement'; return p; };
  const tail = (a, always) => [percent(a), pinMode.checked && pin(a, always)];
  const row = (a, always) => put(h('gta6-item'), icon(a, true), words(a), a.unlocked ? h('gta6-when', a.at > 1 ? 'Unlocked ' + full(a.at) : 'Unlocked') : a.percent ? put(h('gta6-when', a.percent + '%'), bar(a.percent)) : h('gta6-when'), ...tail(a, always));
  const cloak = (title, text, over) => [h('gta6-q', '?'), put(h('gta6-hide'), h('gta6-t', title), h('gta6-d', text), h('gta6-over', over))];
  const veiled = (a, always) => {
   if (!secret(a) || shown.has(a.id)) return row(a, always);
   const e = put(h('gta6-item gta6-hid'), ...cloak('Hidden achievement', "Details for this achievement will be revealed once you've unlocked it", 'Click to reveal spoilers'), ...tail(a)); e.tabIndex = 0; e.setAttribute('role', 'button');
   e.onclick = () => { shown.add(a.id); fill(); dlg.focus({preventScroll: true}); }; e.onkeydown = k => { if (k.target === e && (k.key === 'Enter' || k.key === ' ')) { k.preventDefault(); e.click(); } }; return e;
  };
  const pinBox = () => {
   const all = [...pins].map(id => g.list.find(a => a.id === id)).filter(Boolean), box = put(h('gta6-pinned'), h('gta6-g', `Pinned Achievements (${all.length})`)); if (!all.length) return put(box, h('', "You haven't pinned any achievements yet.", 'p')); let held = null;
   for (const a of all) {
    const e = veiled(a, true), grip = draw('drag'); grip.classList.add('gta6-drag'); e.append(grip); e.title = 'Drag to reorder'; e.dataset.id = a.id; e.draggable = true; box.append(e);
    e.ondragstart = d => { held = e; d.dataTransfer.effectAllowed = 'move'; e.classList.add('gta6-held'); };
    e.ondragover = d => { if (!held) return; d.preventDefault(); if (held !== e) { const r = e.getBoundingClientRect(), past = d.clientY > r.top + r.height / 2; if ((past ? e.nextSibling : e.previousSibling) !== held) past ? e.after(held) : e.before(held); } };
    e.ondragend = () => { held = null; e.classList.remove('gta6-held'); save([...box.querySelectorAll('.gta6-item')].map(e => +e.dataset.id)); };
   }
   return box;
  };
  // The order, counts and rows are the same as in Steam: locked ones are always sorted by rarity, and "Change Sort Order" turns the chosen order around.
  const fill = () => {
   const q = find.value.toLowerCase(), match = a => (a.title + '\n' + a.description).toLowerCase().includes(q), byRarity = l => { const d = rarity ? down : 1; return [...l].sort((a, b) => d * (b.rarity - a.rarity)); }, byDate = l => [...l].sort((a, b) => down * (b.at - a.at));
   findBox.classList.toggle('gta6-set', !!find.value); findBox.lastChild.replaceWith(find.value ? wipe : glass); list.replaceChildren(); if (pinMode.checked) list.append(pinBox());
   const open = off.filter(a => !secret(a)), cloaked = off.filter(secret), parts = []; if (only !== 2) parts.push(['Unlocked', rarity ? byRarity(on) : byDate(on)]); if (only !== 1) { parts.push(['Locked', byRarity(open)]); if (cloaked.length) parts.push(['Hidden', byRarity(cloaked)]); }
   let n = 0;
   parts.forEach(([name, all], i) => {
    const more = i < parts.length - 1;
    if (name === 'Hidden' && !reveal) {
     const e = put(h('gta6-item gta6-hid gta6-all', undefined, 'button'), put(h(''), ...cloak(`${all.length} hidden achievement${all.length > 1 ? 's' : ''}`, all.length > 1 ? "Details for these achievements will be revealed once you've unlocked them" : "Details for this achievement will be revealed once you've unlocked it", 'Click to view all hidden achievements')));
     e.onclick = () => { const y = scroll.scrollTop; reveal = true; fill(); scroll.scrollTop = y; dlg.focus({preventScroll: true}); }; list.append(h('gta6-g', 'Hidden Achievements'), e); return;
    }
    const fits = all.filter(match); list.append(h('gta6-g', `${name} Achievements (${all.length})`));
    if (!all.length && more) list.append(h('gta6-line'));
    for (const a of fits) { const e = veiled(a); e.style.setProperty('--d', Math.min(n++ * 25, 500) + 'ms'); list.append(e); }
    if (fits.length < all.length) { const k = all.length - fits.length, e = put(h('gta6-out', undefined, 'button'), draw('filter'), h('', `${k} achievement${k > 1 ? 's' : ''} hidden by filter`, 'span'), h('', 'Click to clear the filter', 'span')); e.onclick = wipe.onclick; list.append(e); if (more) list.append(h('gta6-line')); }
   });
  };
  scroll.onscroll = () => { back.style.transform = `translateY(${-scroll.scrollTop}px)`; };
  find.oninput = fill;
  const toggle = (name, cls) => { const e = h('', undefined, 'input'); e.type = 'checkbox'; e.setAttribute('role', 'switch'); e.onchange = () => cls ? list.classList.toggle(cls, e.checked) : fill(); return [put(h('', undefined, 'label'), name, e), e]; };
  const dir = put(h('gta6-dir', undefined, 'button'), draw('sort')); dir.title = 'Change Sort Order'; dir.setAttribute('aria-label', dir.title); dir.onclick = e => { e.stopPropagation(); down = -down; dir.classList.toggle('gta6-up', down < 0); fill(); };
  const show = menu('Show', ['All Achievements', 'Unlocked Achievements', 'Locked Achievements'], (i, box) => { only = i; box.classList.toggle('gta6-set', i > 0); fill(); }), order = menu('Sort By', ['Unlock Date', 'Rarity'], i => { rarity = i; fill(); }, dir);
  const glass = draw('find'), wipe = put(h('', undefined, 'button'), draw('clear')), findBox = put(h('gta6-find'), find, glass); wipe.setAttribute('aria-label', 'Clear search'); wipe.onclick = () => { find.value = ''; fill(); find.focus({preventScroll: true}); };
  const [globLabel] = toggle('Show Global Stats', 'gta6-glob'), [pinLabel, pinMode] = toggle('Pin Achievements'), ports = h('', 'Launch options...', 'button'); ports.onclick = () => { close(); start(g); };
  const prog = put(h('gta6-prog'), on.some(rare) && h('gta6-gold', on.filter(rare).length + ' rare'), put(h('', `${on.length}/${g.list.length} achievements unlocked `), h('gta6-dim', `(${pct(g)}%)`, 'span')), bar(pct(g)));
  const info = put(h(''), h('', g.name, 'h1'), put(h('gta6-meta'), h('', `Achievements: ${on.length} / ${g.list.length}`, 'span'), h('', `Playtime: ${time(g.seconds)}`, 'span'))), head = put(h('gta6-head'), g.cover && cover, info), wide = Math.min(1200, r.width - 32) > 850; if (wide) veil.style.paddingTop = '56px'; (wide ? info : head).append(prog);
  put(scroll, head, g.ports.length > 1 && put(h('gta6-ports'), put(h(''), h('', g.ports.length + ' PC ports', 'b'), ' share these achievements'), ports), put(h('gta6-tools'), globLabel, pinLabel, h('gta6-space'), show, order, findBox), list); fill();
  close = modal(veil, dlg, () => { close = null; if (pinned) clear(); }); x.onclick = () => close();
  put(veil, put(dlg, put(h('gta6-clip'), back), scroll, x)); document.body.append(veil); dlg.focus();
 }
 // Escape, a click beside the window and Tab work as in Steam's own windows.
 function modal(veil, dlg, closed) {
  const from = document.activeElement;
  const shut = () => { document.removeEventListener('keydown', keys, true); veil.remove(); closed(); from?.focus?.(); };
  const keys = e => {
   if (e.key === 'Escape') { const menu = dlg.querySelector('[aria-expanded=true]'); e.stopPropagation(); menu ? menu.click() : shut(); }
   else if (e.key === 'Tab') { const stops = [...dlg.querySelectorAll('button,input,[tabindex="0"]')].filter(e => e.offsetParent), i = stops.indexOf(document.activeElement); e.preventDefault(); stops[(i + (e.shiftKey ? stops.length - 1 + (i < 0) : 1)) % stops.length].focus(); }
  };
  dlg.tabIndex = -1; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); veil.onclick = e => { if (e.target === veil) shut(); }; document.addEventListener('keydown', keys, true);
  return shut;
 }

 // Launch options. The choice is kept in the shortcut's own launch options, so a desktop shortcut starts the last used port.
 const main = window.opener || window, Apps = main.SteamClient.Apps, current = new Map();
 const watching = games.map(g => Apps.RegisterForAppDetails(g.appid, d => current.set(g.appid, d.strShortcutLaunchOptions || '')));
 let asking = null;
 function ask(g, force) {
  const now = current.get(g.appid) || ''; if (g.ports.length < 2 || !force && now.endsWith(' always')) return null;
  asking?.(); if (!document.hasFocus()) window.SteamClient?.Window?.BringToFront?.();
  return new Promise(done => {
   const veil = h('gta6-ask gta6-veil'), dlg = h('gta6-dlg'), opts = h('gta6-opts'), always = h('', undefined, 'input'), play = h('', 'Play', 'button'), cancel = h('', 'Cancel', 'button'), xx = put(h('gta6-shut', undefined, 'button'), draw('x')); xx.setAttribute('aria-label', 'Close'); veil.style.inset = '0';
   const radios = g.ports.map((p, i) => { const e = h('', undefined, 'input'); e.type = 'radio'; e.name = 'gta6-port'; e.checked = now ? now.startsWith(p.options) : !i; opts.append(put(h('', undefined, 'label'), e, p.name + (p.note ? ` (${p.note})` : ''))); return e; });
   if (!radios.some(e => e.checked)) radios[0].checked = true;
   always.type = 'checkbox'; always.checked = now.endsWith(' always'); dlg.setAttribute('aria-label', 'Select launch option');
   const shut = asking = modal(veil, dlg, () => { asking = null; done(false); });
   cancel.onclick = xx.onclick = () => shut();
   play.onclick = async () => {
    const want = g.ports[radios.findIndex(e => e.checked)].options + (always.checked ? ' always' : ''); play.disabled = true;
    Apps.SetShortcutLaunchOptions(g.appid, want);
    for (let i = 0; i < 30 && current.get(g.appid) !== want; i++) await new Promise(r => setTimeout(r, 100)); // Steam must have saved it before it starts the game
    done(current.get(g.appid) === want); shut();
   };
   dlg.onkeydown = e => { if (e.key === 'Enter' && e.target !== cancel && e.target !== xx) { e.preventDefault(); play.click(); } };
   put(dlg, xx, h('', g.name, 'h1'), put(h('gta6-in2'), h('', `Select launch option (${g.ports.length})`, 'h2'), opts, put(h('gta6-always', undefined, 'label'), always, 'Always use this option'), h('gta6-foot', "You can view launch options and edit your selection from the arrow next to Play on this app's Library page.")), put(h('gta6-btns'), play, cancel));
   veil.append(dlg); document.body.append(veil); dlg.focus();
  });
 }
 main.__GTA6_PICK__ = {win: window, ask: id => { const g = games.find(g => BigInt(id) >> 32n === BigInt(g.appid)); return g && ask(g); }};
 const start = async g => { if (await ask(g, true)) main.__GTA6_RUN__.call(Apps, String(BigInt(g.appid) << 32n | 0x2000000n), '', -1, 100); };

 const clear = () => { close?.(); document.querySelectorAll('.gta6:not(style)').forEach(e => e.remove()); hidden.forEach(e => { e.style.display = ''; }); hidden = []; document.querySelector('.gta6-page')?.classList.remove('gta6-page'); };
 function tick() {
  const route = String(window.opener?.MainWindowBrowserManager?.m_lastLocation?.pathname || ''), g = games.find(g => route.split('/')[3] === String(g.appid) && route.startsWith('/library/app/'));
  const old = document.querySelector('.gta6-ach');
  if (!g || !phrase) { if (document.querySelector('.gta6:not(style)')) clear(); return; }
  if (old && old.dataset.key !== g.appid + ':' + old.parentElement.clientWidth) clear();
  if (!document.querySelector('.gta6-ach')) {
   const text = [...document.querySelectorAll('div')].find(e => !e.childElementCount && e.textContent.includes(phrase)), card = text?.parentElement?.parentElement?.parentElement, columns = card?.parentElement;
   if (!columns) return;
   const heading = [...columns.querySelectorAll('h2')].find(e => !card.contains(e)), section = heading?.parentElement, ach = h('gta6 gta6-ach');
   // Copy Steam's own section heading so it looks the same after Steam changes its style.
   if (section) { ach.className += ' ' + section.className; const copy = heading.cloneNode(true); let leaf = copy; while (leaf.firstElementChild) leaf = leaf.firstElementChild; leaf.textContent = 'Achievements'; ach.append(copy); }
   else ach.append(h('gta6-h', 'Achievements'));
   const parent = section?.parentElement || columns; ach.dataset.key = g.appid + ':' + parent.clientWidth;
   ach.append(sidebar(g, parent.clientWidth - 40)); parent.insertBefore(ach, section || card);
   columns.before(info(g), links());
   card.before(activity(g)); card.style.display = 'none'; hidden.push(card);
   let page = columns; while (page.parentElement && !/auto|scroll/.test(getComputedStyle(page).overflowY)) page = page.parentElement; page.classList.add('gta6-page');
  }
  for (const s of document.querySelectorAll('svg.SVGIcon_Settings')) {
   let line = s; for (let i = 0; i < 5; i++) line = line?.parentElement; const place = line?.children[1]?.firstElementChild?.firstElementChild;
   if (!place || line.childElementCount !== 3) continue;
   // Steam keeps a spare copy of this bar outside the page, so an old one can come back.
   const button = [...line.children[0].querySelectorAll('[role=button]')].find(e => getComputedStyle(e).backgroundImage !== 'none');
   const paint = more => { const now = button && getComputedStyle(button).backgroundImage, last = now?.match(/rgb[^)]*\)(?= \d+%\)$)/)?.[0]; if (last && more) more.style.background = now.replace(/rgb[^)]*\) 0%/, last + ' 0%'); };
   paint(line.querySelector('.gta6-more2'));
   const had = line.querySelector('.gta6-stats'), key = run + ':' + g.appid + ':' + (button?.getBoundingClientRect().height < 40); if (had?.dataset.key === key) continue;
   line.querySelectorAll('.gta6').forEach(e => e.remove());
   if (g.ports.length > 1) { const m = h('gta6 gta6-more2', '▼', 'button'); m.setAttribute('aria-label', m.title = 'Launch options'); m.onclick = () => start(g); line.children[0].style.display = 'flex'; line.children[0].append(m); paint(m); }
   const gear = s.closest('[role=button]'), heart = line.children[2].querySelectorAll('[role=button]'), i = gear.cloneNode(false); i.classList.add('gta6'); i.setAttribute('aria-label', i.title = 'Game info');
   i.innerHTML = '<svg viewBox="0 0 36 36" style="width:22px;height:22px;color:rgba(255,255,255,.5)"><path fill-rule="evenodd" fill="currentColor" d="M18 3a15 15 0 1 0 0 30 15 15 0 0 0 0-30Zm2.500 23h-5V16h5v10ZM18 14a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/></svg>';
   i.onclick = () => { infoOpen = !infoOpen; const e = document.querySelector('.gta6-info'); if (e) e.style.display = infoOpen ? '' : 'none'; }; i.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') i.onclick(); };
   heart[heart.length - 1].before(i); const now = stats(g); now.dataset.key = key; if (button?.getBoundingClientRect().height < 40) now.classList.add('gta6-small'); place.append(now);
  }
  // Steam puts a small, already blurred copy of the banner behind normal games, but not behind shortcuts.
  if (g.blur) for (const hero of document.querySelectorAll(`img[src*="/customimages/${g.appid}_hero"]:not(.gta6-blur img)`)) {
   if (hero.parentElement.querySelector('.gta6-blur')) continue;
   const height = hero.getBoundingClientRect().height, make = (css) => { const b = h('gta6 gta6-blur'), i = h('', undefined, 'img'); i.src = g.blur; i.alt = ''; b.style.cssText = css; return put(b, i); };
   hero.before(make(`height:${height + 32}px;-webkit-mask:linear-gradient(#000,transparent)`), make(`top:${height}px;height:640px;opacity:.2;filter:saturate(2);-webkit-mask:linear-gradient(transparent,#000 40%,transparent)`));
  }
 }
 // Runs in the same moment Steam changes its page, so the parts are there before anything is painted. The timer only catches what the observer cannot see, such as a resize.
 let frame = 0;
 const seen = new MutationObserver(() => { if (!document.querySelector('.gta6-ach')) tick(); else frame ||= requestAnimationFrame(() => { frame = 0; tick(); }); });
 seen.observe(document, {childList: true, subtree: true});
 const timer = setInterval(tick, 1000); window.__GTA6_PANEL__ = true;
 window.__GTA6_CLEAN__ = () => { clearInterval(timer); seen.disconnect(); cancelAnimationFrame(frame); asking?.(); watching.forEach(w => w?.unregister?.()); if (main.__GTA6_PICK__?.win === window) main.__GTA6_PICK__ = null; clear(); style.remove(); };
 tick();
})(__GAMES__)
