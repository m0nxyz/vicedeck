// Based on Taiga Launcher (Apache 2.0), changed for ViceDeck. See NOTICE.
// Shows Steam's own achievement popup. Runs in Steam's SharedJSContext. Approach from Taiga Launcher / NativeGameLink (MIT).
// Taiga finds the message class through webpack, which newer Steam builds no longer have, so the message is encoded here.
// Fields of CClientNotificationAchievement: 1 id, 2 appid, 3 name, 4 description, 5 image, 6 achieved, 7 time.
window.__GTA6_NOTIFY__ = async p => {
 try {
  const store = window.NotificationStore; if (typeof store?.OnNotification !== 'function') return 'no NotificationStore';
  const out = [], varint = n => { n = Number(n) || 0; while (n > 127) { out.push(n % 128 + 128); n = Math.floor(n / 128); } out.push(n); };
  const text = (field, s) => { const b = new TextEncoder().encode(String(s || '')); out.push(field << 3 | 2); varint(b.length); for (const x of b) out.push(x); };
  const number = (field, n) => { out.push(field << 3); varint(n); };
  text(1, p.id); number(2, p.appid); text(3, p.title); text(4, p.description); text(5, p.icon); number(6, 1); number(7, Math.floor(Date.now() / 1000));
  const id = window.__GTA6_NEXT__ = (window.__GTA6_NEXT__ || -9000) - 1;
  store.OnNotification(id, 5, new Uint8Array(out).buffer);
  const toast = store.m_rgNotificationToasts.find(n => n.notificationID === id) || (store.m_rgPendingToasts || []).find(n => n.notificationID === id) || (store.m_valueCurrentToast?.Value?.notificationID === id && store.m_valueCurrentToast.Value);
  if (!toast) return 'Steam did not queue the popup';
  setTimeout(() => { try { store.ExpireToast(toast); } catch {} }, 6000);
  return true;
 } catch (e) { return 'error: ' + e.message; }
};

// Every Play button in Steam ends in RunGame. For our game the library window asks for a launch option first.
window.__GTA6_RUN__ ||= SteamClient.Apps.RunGame;
SteamClient.Apps.RunGame = (id, ...more) => {
 const go = () => window.__GTA6_RUN__.call(SteamClient.Apps, id, ...more), pick = window.__GTA6_PICK__;
 let answer = null; try { answer = pick && !pick.win.closed && pick.ask(String(id)); } catch {} // never block a launch
 return answer ? answer.then(yes => yes && go()) : go();
};
