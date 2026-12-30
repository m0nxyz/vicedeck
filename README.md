# ViceDeck

Finds the GTA VI PC ports on your PC and adds them to Steam as one game, "Grand Theft Auto VI", with a launch option
window, an achievements page and unlock popups. Windows only.

Based on [Taiga Launcher](https://github.com/GabrielTaiga/Taiga-Launcher-for-Steam), created by Taiga (GabrielTaiga). Modified, not an official release.
No game files, ports or pictures are included.

## Use

1. Install [Node.js](https://nodejs.org) 22 or newer. Nothing else needs installing.
2. Run `Add GTA VI to Steam.cmd`. It lists the ports it finds; press Enter for all, or type numbers. The first is the default.
3. If Steam was not started with its debugging switch, the tool asks to restart it once.

| Command | What it does |
|---|---|
| `node gta6-steam.mjs` | find ports and add them |
| `node gta6-steam.mjs pictures [saved page]` | get the pictures, same as `Download pictures.cmd` |
| `node gta6-steam.mjs autostart [off]` | keep the achievements page in Steam, or stop doing so |
| `node gta6-steam.mjs test` | show a sample popup |
| `node gta6-steam.mjs remove` | take the game out of Steam |
| `node --test test.mjs` | run the tests |

## Ports

Larp More Better, larp, America's Launcher, VIctory Bogdy, Vodka, Vodka Continued, Nerr, Shadder and MiniXS.
Larp More Better records achievements itself. Other ports need the SumoNoir Achievements mod, if they can load mods.
To add a port, add a line to `PORTS` in `lib/ports.mjs`.

## Pictures

No pictures are included, because they belong to Rockstar Games. The tool works without them: cover, banner and logo are
made on your PC from the game's own `xbs_splash.png`, and every achievement shows the game's icon.

For better ones, run `Download pictures.cmd`:

1. It downloads the cover, banner, logo and wide cover from [SteamGridDB](https://www.steamgriddb.com/game/5309313). Thanks to nativecoruscant, r_dsgnd and mipai for sharing them there.
2. It opens the [PS5 trophy list on PSNProfiles](https://psnprofiles.com/trophies/43531-grand-theft-auto-vi). That site does not let scripts in, so save the page yourself: Ctrl+S, "Webpage, Complete", in Downloads. The script takes the 54 achievement pictures out of it.
3. If the game is already in Steam, its page gets the new pictures.

Your own pictures work too: put `cover.png` (600x900), `hero.png` or `hero.jpg` (3840x1240 or 1920x620), `logo.png` and `wide.png` (920x430) in a
folder named `own`, and `1.png` to `54.png` in `lib/icons`, then run `Add GTA VI to Steam.cmd` again.
[Rockstar's artwork](https://www.rockstargames.com/VI/media) is a good source for banners. Please do not publish these pictures with the code.

<details><summary>Which number is which achievement</summary>

| File | Achievement |
|---|---|
| 1.png | Just Like Paradise |
| 2.png | Paradise Lost |
| 3.png | T\*\*s Ass Drug Money |
| 4.png | Vice City, Baby! |
| 5.png | Top Of The World, Ma |
| 6.png | You Gotta Know When to Get Off |
| 7.png | Trust |
| 8.png | Break the Bank |
| 9.png | Family Matters |
| 10.png | DWNFALL |
| 11.png | Hi-Jacked |
| 12.png | Snow Storm |
| 13.png | A Long Road |
| 14.png | Cunning Stunts |
| 15.png | Master of None |
| 16.png | The Shootist |
| 17.png | Top Fun |
| 18.png | Earn Cash, Not Kudos |
| 19.png | Baited My Tackle |
| 20.png | Stick Fiddler |
| 21.png | Road to Rehabilitation |
| 22.png | This Was No Boat Accident |
| 23.png | The Lone Rider |
| 24.png | Strangers & Freaks |
| 25.png | Supply & Demand |
| 26.png | Spin On This! |
| 27.png | Positive Mental Attitude |
| 28.png | Fair Game |
| 29.png | Don't Touch My Deck |
| 30.png | You WAiNKer! |
| 31.png | One Last Thing |
| 32.png | Hot Together |
| 33.png | Retail Therapy |
| 34.png | Whip It Good |
| 35.png | Gunslinger |
| 36.png | Catch Me If You Can |
| 37.png | Challenging Tank |
| 38.png | Sneakthief |
| 39.png | Maximum Withdrawal |
| 40.png | A Classic Blitz Play |
| 41.png | The Goodtime State |
| 42.png | Pest Control |
| 43.png | In The Beginning… |
| 44.png | Capital Offense |
| 45.png | Let’s Go Bowling |
| 46.png | Personal Best |
| 47.png | Actions Speak Louder |
| 48.png | Bad Luck, I Guess |
| 49.png | The Truth Is Out There |
| 50.png | Ten Pin |
| 51.png | Dime on the Dollar |
| 52.png | Treat Yo Self |
| 53.png | Little Boxes |
| 54.png | On the Spot |

</details>

## What it changes

- Steam: one shortcut and its artwork. `shortcuts.vdf` is copied into this folder first.
- Steam's folder: an empty file `.cef-enable-remote-debugging`. It opens Steam's interface to programs on this PC
  (`127.0.0.1:8080`), and Steam keeps it on until you delete that file.
- Windows: a startup entry named "GTA VI to Steam", removed by `autostart off` or `remove`.

A Steam update can break the page, because Steam has no official way to add it.

## License

Apache License 2.0, see [LICENSE](LICENSE). Keep [NOTICE](NOTICE) and the credit to Taiga in any copy you share.
