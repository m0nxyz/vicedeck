# Known issues

| Issue | What to do |
|---|---|
| **A Steam update can break the page.** Steam has no official way to add it. | [Report it](https://github.com/m0nxyz/vicedeck/issues/new/choose). Your games still start without the page. |
| **The page is missing after a Steam restart.** | Wait a few seconds. If it stays away, run `node gta6-steam.mjs autostart`. |
| **You moved the ViceDeck folder and Play stopped working.** | Steam still points to the old place. Run `Add GTA VI to Steam.cmd` again. |
| **"No Achievements" beside a port.** | [Install the Achievements mod](../README.md#achievements-mod). If it is there already, your version of the port is too old to load mods. |
| **A port asks for Windows permission.** | It is set to run as administrator. That is the port's own setting. |
| **Achievement pictures are missing.** | Save the PSNProfiles page again as "Webpage, Complete" after it has fully loaded. |

## Not fully tested yet

- A real unlock while playing was tested in Larp More Better only. The other ports were tested with sample unlocks.
- Nerr, Shadder and MiniXS are recognised by file name only.
- Steam's Big Picture mode was not tested.

If you try one of these, please [say how it went](https://github.com/m0nxyz/vicedeck/issues/new/choose).
