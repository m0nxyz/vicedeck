<p align="center"><img src="docs/images/banner.jpg" alt="ViceDeck: all your ports, one Steam library" width="100%"></p>

<p align="center">
  <a href="https://github.com/m0nxyz/vicedeck/archive/refs/heads/main.zip">Download</a> &nbsp;·&nbsp;
  <a href="#installing">Installing</a> &nbsp;·&nbsp;
  <a href="#ports">Ports</a> &nbsp;·&nbsp;
  <a href="docs/pictures.md">Pictures</a> &nbsp;·&nbsp;
  <a href="docs/known-issues.md">Known issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/m0nxyz/vicedeck/issues/new/choose">Report a bug</a>
</p>

ViceDeck adds the GTA VI PC ports you already have to Steam. They all go under one "Grand Theft Auto VI" entry, and when
you press Play, you pick which port to start. It also adds an achievements page with all 54 achievements, and a Steam
popup when you unlock one.

It runs on Windows and needs Node.js 22 or newer. It is based on the code of
[Taiga Launcher](https://github.com/GabrielTaiga/Taiga-Launcher-for-Steam).

> [!IMPORTANT]
> ViceDeck does not include or download the game or any port. Use it only with a game you legally own.

## Screenshots

![The game's page in the Steam library](docs/images/library-page.png)

<table>
  <tr>
    <td width="64%" valign="top"><img src="docs/images/achievements.png" alt="Achievements window"><br>The achievements window</td>
    <td width="36%" valign="top"><img src="docs/images/launch-options.png" alt="Launch option window with six ports"><br>What you get when you press Play</td>
  </tr>
</table>

The art in these screenshots is Claude Theft Auto, a parody that comes with the tool. If you want the normal GTA VI cover,
banner and logo, run `Download pictures.cmd` and choose 1. The same file switches back to the parody.

## Installing

1. Install [Node.js](https://nodejs.org), version 22 or newer.
2. [Download the ZIP](https://github.com/m0nxyz/vicedeck/archive/refs/heads/main.zip) and unpack it somewhere it can stay. Steam starts the game from that folder, so if you move it later you have to add the game again.
3. Run `Download pictures.cmd` if you want one of the two looks. You can skip this. The art is then made from the game's own splash screen, and every achievement shows a plain trophy.
4. Run `Add GTA VI to Steam.cmd`. It searches your drives for ports and lists what it found. Press Enter to add them all.

The first time, Steam usually has to restart with its debugging option on, because that is how the page gets into the
library. ViceDeck asks before it does that.

## Ports

| Port | Achievements |
|---|---|
| Larp More Better | Yes, built into the port |
| larp, Vodka, Vodka Continued | Yes, with SumoNoir's Achievements mod |
| VIctory Bogdy, Nerr, Shadder, MiniXS | With the same mod, if your version can load mods |
| America's Launcher | Depends on what you start from it |

If a port cannot record achievements right now, the window that opens on Play says "No Achievements" next to it.

Nerr, Shadder and MiniXS are only recognised by their file name. They have not been tried. If yours is missing from the
list, [open an issue](https://github.com/m0nxyz/vicedeck/issues/new/choose) or
[add it yourself](CONTRIBUTING.md#add-a-port), which is usually one line.

## Achievements

ViceDeck reads the progress files your ports write and never changes them. If you unlocked something in two ports, it
counts once, with the earlier date.

They are not real Steam achievements. You see them in Steam on your own PC, but they are not on your profile and your
friends cannot see them.

![Steam's popup for In The Beginning... in the bottom right corner of the game](docs/images/unlock-in-game.jpg)

This is a real unlock in Larp More Better on 31 December 2026: one cocktail at the Ocean View rooftop bar, and Steam's
popup came up in the corner. The achievement was on the page in Steam afterwards.

Larp More Better also reads what you already did in your save. In that test, nine older achievements showed up as well.
They have no date and get no popup.

The other ports have not been tested with a real unlock yet, and neither has Big Picture mode. If you try one of these,
[say how it went](https://github.com/m0nxyz/vicedeck/issues/new/choose).

## What it changes on your PC

- It adds one shortcut and its artwork to Steam. Your `shortcuts.vdf` is copied into the ViceDeck folder first.
- It puts an empty file called `.cef-enable-remote-debugging` in Steam's folder. While that file is there, any program on your PC can talk to Steam's interface through `127.0.0.1:8080`.
- It adds a startup entry called "GTA VI to Steam", which puts the page back after a restart.

To remove it, run `node gta6-steam.mjs remove` in the ViceDeck folder. That takes out the shortcut and the startup entry.
The `.cef-enable-remote-debugging` file stays, so delete it yourself if nothing else you use needs it.

A Steam update can break the page, since Steam has no official way to add one. The ports still start if that happens.

## Commands

The two `.cmd` files cover normal use. Everything else is run from the ViceDeck folder:

```
node gta6-steam.mjs                  find ports and add them
node gta6-steam.mjs pictures         choose a look
node gta6-steam.mjs autostart        keep the page in Steam after a restart
node gta6-steam.mjs autostart off    stop doing that
node gta6-steam.mjs test             show a sample popup
node gta6-steam.mjs remove           take the game out of Steam
```

[How it works](docs/how-it-works.md) explains the code. The tests run with `node --test tests/test.mjs`.

## Credits

- [Taiga Launcher](https://github.com/GabrielTaiga/Taiga-Launcher-for-Steam) by Taiga (GabrielTaiga). ViceDeck is a modified version of its code, not an official release.
- [SumoNoir](https://github.com/Sumo1433) for the Achievements mod and its achievement ids.
- nativecoruscant, r_dsgnd and mipai for the artwork they shared on [SteamGridDB](https://www.steamgriddb.com/game/5309313).
- [PSNProfiles](https://psnprofiles.com/trophies/43531-grand-theft-auto-vi) for the trophy list and the PS5 rarity numbers.
- [FonkyFlav](https://www.reddit.com/user/FonkyFlav/) made the Claude Theft Auto poster and wide cover. Both were cropped to fit Steam, and the Rockstar badge was removed.
- [m0nxyz](https://github.com/m0nxyz) made the Claude Theft Auto background and logo.

## License

ViceDeck is under the [GNU GPL, version 3 or later](LICENSE). You can use, change and share it. If you share a changed
version, or a program that uses this code, it has to be open source under the GPL too.

The parts that come from Taiga Launcher were released under [Apache 2.0](licenses/Apache-2.0.txt). Keep the
[NOTICE](NOTICE) file and the credit to Taiga in any copy. The Claude Theft Auto pictures are not covered by the GPL.

ViceDeck is not affiliated with Rockstar Games, Take-Two, Valve or any of the ports. "Grand Theft Auto" belongs to
Take-Two Interactive.
