<p align="center">
  <img src="docs/images/banner.svg" alt="ViceDeck: your GTA VI PC ports, one Steam page" width="100%">
</p>

<p align="center">
  <b><a href="https://github.com/m0nxyz/vicedeck/archive/refs/heads/main.zip">Download</a></b> &nbsp;|&nbsp;
  <b><a href="#quick-start">Quick start</a></b> &nbsp;|&nbsp;
  <b><a href="docs/known-issues.md">Known issues</a></b> &nbsp;|&nbsp;
  <b><a href="https://github.com/m0nxyz/vicedeck/issues/new/choose">Report a bug</a></b>
</p>

<p align="center">
  <img alt="Windows only" src="https://img.shields.io/badge/Windows-only-ff7d86?labelColor=2b1b4d">
  <img alt="Node.js 22 or newer" src="https://img.shields.io/badge/Node.js-22%2B-ffb36b?labelColor=2b1b4d">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-c2478f?labelColor=2b1b4d">
  <a href="LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache%202.0-9a6bff?labelColor=2b1b4d"></a>
</p>

You installed three GTA VI ports, and Steam shows none of them. Or it shows three grey boxes.

**ViceDeck finds every port on your PC and turns them into one proper Steam game**: a single "Grand Theft Auto VI" entry
with a launch option window, an achievements page and unlock popups, styled to match the rest of your library.

> [!IMPORTANT]
> Use it only with a game you legally own. ViceDeck does **not** include or download the game or any port.
> The game's official pictures are not part of the tool either. You choose the look: official, or the parody you see below.

## Screenshots

<img src="docs/images/library-page.png" alt="The game's page in the Steam library, with banner, logo, Play button and achievements" width="100%">

<table>
  <tr>
    <td width="64%" valign="top"><img src="docs/images/achievements.png" alt="Achievements window with search, sorting and global stats"><br><sub><b>Achievements</b>: search, sort, pin and compare with PS5 players</sub></td>
    <td width="36%" valign="top"><img src="docs/images/launch-options.png" alt="Launch option window listing six ports"><br><sub><b>Launch options</b>: pick a port each time, or always use one</sub></td>
  </tr>
</table>

> [!NOTE]
> These are real windows in Steam, shown with the **Claude Theft Auto** parody look and plain trophies.
> Want the official GTA VI cover, banner, logo and achievement pictures instead? Run `Download pictures.cmd` and choose **1**. See [Pictures](docs/pictures.md).

## Features

<table>
  <tr>
    <td width="50%" valign="top"><b>🎮 One game, every port</b><br>All your ports sit behind one Play button. No duplicates in your library.</td>
    <td width="50%" valign="top"><b>🏆 54 achievements</b><br>Unlocks from all ports count together in one list, with the earliest date kept.</td>
  </tr>
  <tr>
    <td valign="top"><b>🔔 Steam popups</b><br>A new unlock shows up as Steam's own achievement popup.</td>
    <td valign="top"><b>🔍 Finds ports for you</b><br>Searches your drives, so you do not have to look for a single .exe.</td>
  </tr>
  <tr>
    <td valign="top"><b>🖼️ Two looks</b><br><code>Download pictures.cmd</code> sets the official artwork or the Claude Theft Auto parody. See <a href="docs/pictures.md">Pictures</a>.</td>
    <td valign="top"><b>🔁 Survives restarts</b><br>A small helper puts the page back after Steam or Windows restarts.</td>
  </tr>
</table>

These are not real Steam achievements: they show up in Steam on your PC, but not on your Steam profile.

## Quick start

1. Install [Node.js](https://nodejs.org) 22 or newer.
2. [Download ViceDeck](https://github.com/m0nxyz/vicedeck/archive/refs/heads/main.zip) and unpack it into a folder you will keep. Steam starts the game from there.
3. Optional: run **`Download pictures.cmd`** and choose a look: official or Claude Theft Auto.
4. Run **`Add GTA VI to Steam.cmd`** and press Enter to add every port it found.
5. Open Steam and press **Play**.

If Steam was not started with its debugging switch, ViceDeck asks before restarting it once.

## Supported ports

| Port | Achievements |
|---|---|
| Larp More Better | Built in |
| larp, Vodka, Vodka Continued | With the SumoNoir Achievements mod |
| America's Launcher | Depends on the port you start from it |
| VIctory Bogdy, Nerr, Shadder, MiniXS | With the same mod, if the port can load mods |

The launch option window marks ports that cannot record achievements right now. Missing one?
[Ask for it](https://github.com/m0nxyz/vicedeck/issues/new/choose), or [add it yourself](CONTRIBUTING.md#add-a-port): it is usually one line.

## How it works

```mermaid
flowchart LR
  P[Your ports] --> V[ViceDeck]
  A[Achievement files] --> V
  V --> S[One Steam game]
  S --> L[Launch options]
  S --> H[Achievements page]
  S --> N[Unlock popups]
```

Curious about the details? Read [How it works](docs/how-it-works.md).

<details><summary><b>Commands</b></summary>

| Command | What it does |
|---|---|
| `node gta6-steam.mjs` | find ports and add them |
| `node gta6-steam.mjs pictures [saved page]` | get the pictures |
| `node gta6-steam.mjs autostart [off]` | keep the achievements page in Steam, or stop doing so |
| `node gta6-steam.mjs test` | show a sample popup |
| `node gta6-steam.mjs remove` | take the game out of Steam |
| `node --test tests/test.mjs` | run the tests |

</details>

## What it changes on your PC

- **Steam:** one shortcut and its artwork. Your `shortcuts.vdf` is copied into the ViceDeck folder first.
- **Steam's folder:** an empty file named `.cef-enable-remote-debugging`. It lets programs on this PC talk to Steam's
  interface (`127.0.0.1:8080`), and stays on until you delete that file.
- **Windows:** a startup entry named "GTA VI to Steam".

**To undo it,** run `node gta6-steam.mjs remove`. That takes out the shortcut and the startup entry. Then delete the empty file yourself.

## Credits

- **[Taiga Launcher](https://github.com/GabrielTaiga/Taiga-Launcher-for-Steam)** by Taiga (GabrielTaiga). ViceDeck is based on its code. Modified, not an official release.
- **[SumoNoir](https://github.com/Sumo1433)** for the Achievements mod and its achievement ids.
- **nativecoruscant, r_dsgnd and mipai** for the artwork they shared on [SteamGridDB](https://www.steamgriddb.com/game/5309313).
- **Claude Theft Auto** is a fan parody that went around online. Its maker is unknown to us. Is it yours? [Tell us](https://github.com/m0nxyz/vicedeck/issues/new/choose) and we will credit you or take it out.
- **[PSNProfiles](https://psnprofiles.com/trophies/43531-grand-theft-auto-vi)** for the trophy list and PS5 rarity.

## License

[Apache License 2.0](LICENSE). Keep [NOTICE](NOTICE) and the credit to Taiga in any copy you share.

Not affiliated with Rockstar Games, Take-Two, Valve or any port. "Grand Theft Auto" belongs to Take-Two Interactive.
