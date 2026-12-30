# Pictures

The game's official pictures are not part of the tool, because they belong to Rockstar Games. ViceDeck works without them: the cover, banner and logo
are made on your PC from the game's own `xbs_splash.png`, and every achievement shows a plain trophy.

## The easy way

Run `Download pictures.cmd` and choose a look. You can switch at any time by running it again.

| Choice | What you get |
|---|---|
| **1. Official** | the GTA VI cover, banner, logo and wide cover, and the 54 PS5 achievement pictures |
| **2. Claude Theft Auto** | the parody look from the screenshots. Downloaded from Image Chest ([cover](https://cdn.imgchest.com/files/54e677729343.jpg), [banner](https://cdn.imgchest.com/files/edec52c4cc80.webp), [logo](https://cdn.imgchest.com/files/97b4f553cd29.webp), [wide cover](https://cdn.imgchest.com/files/ea7801a19125.jpg)) and fitted to Steam's sizes on your PC. Achievement pictures you already have stay |

With the official look:

1. It downloads the cover, banner, logo and wide cover from [SteamGridDB](https://www.steamgriddb.com/game/5309313).
2. It opens the [PS5 trophy list on PSNProfiles](https://psnprofiles.com/trophies/43531-grand-theft-auto-vi). That site does not let scripts in, so save the page yourself: Ctrl+S, "Webpage, Complete", in Downloads. ViceDeck takes the 54 achievement pictures out of it.
3. If the game is already in Steam, its page gets the new pictures.

Already saved the page somewhere else? Drop it onto `Download pictures.cmd`.

## Your own pictures

Put them in these places, then run `Add GTA VI to Steam.cmd` again. [Rockstar's artwork](https://www.rockstargames.com/VI/media) is a good source for banners.

| Picture | File | Size |
|---|---|---|
| Cover | `own/cover.png` | 600x900 |
| Banner | `own/hero.png` or `own/hero.jpg` | 3840x1240 or 1920x620 |
| Logo | `own/logo.png` | transparent |
| Wide cover | `own/wide.png` | 920x430 |
| Achievements | `lib/icons/1.png` to `54.png` | square, 112x112 or larger |

Please do not publish these pictures with the code. Git already skips the `own`, `art` and `lib/icons` folders.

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
