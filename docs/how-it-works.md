# How it works

## Finding ports

`lib/ports.mjs` searches your drives for the programs in its `PORTS` list. Some ports share a file name with other tools, so
they are also checked for a file only that port has. A port that is not set up yet is listed, but not added.

## The Steam entry

Steam gets one shortcut. Its launch options hold the port you picked last, and `play.vbs` starts that port without a
console window. When you press Play, the launch option window opens first, unless you ticked "Always use this option".

## The page

Steam's library is a web page inside the Steam client. With `.cef-enable-remote-debugging` in Steam's folder, programs on your
own PC can talk to it on `127.0.0.1:8080`. A helper uses that to add the achievements page, the launch option window and the
popups. The parts are drawn in the same moment Steam draws its own page, so nothing flashes or jumps.

This changes what Steam shows on your PC. The achievements are **not** real Steam achievements: they do not appear on your
Steam profile, and your friends cannot see them.

## Achievements

| Port | Where progress is read from |
|---|---|
| Larp More Better | its own `achievements.json` |
| Others | `progress.txt`, written by the SumoNoir Achievements mod |

The helper only reads these files. An achievement counts when any of your ports has it, with the earliest known date. Only
unlocks from the last five minutes get a popup, so loading an old save does not set off dozens of them.

## Files

| Path | What it is |
|---|---|
| `gta6-steam.mjs` | the program and its commands |
| `lib/ports.mjs` | finds ports, reads achievements |
| `lib/panel.js` | everything drawn in Steam's library |
| `lib/notify.js` | popups and the Play button |
| `lib/live-sync.js` | adds or removes the shortcut while Steam is open |
| `lib/steam-inject.mjs` | the connection to Steam |
| `lib/pictures.mjs`, `scripts/art.ps1`, `scripts/parody.ps1` | artwork |
| `play.vbs`, `watch.vbs` | start the port and the helper without a window |
| `tests/test.mjs` | tests |
