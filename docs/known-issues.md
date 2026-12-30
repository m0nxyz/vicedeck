# Known issues

| Issue | What to do |
|---|---|
| **A Steam update can break the page.** Steam has no official way to add it. | [Report it](https://github.com/m0nxyz/vicedeck/issues/new/choose). Your games still start without the page. |
| **The page is missing after a Steam restart.** | Wait a few seconds. If it stays away, run `node gta6-steam.mjs autostart`. |
| **You moved the ViceDeck folder and Play stopped working.** | Steam still points to the old place. Run `Add GTA VI to Steam.cmd` again. |
| **"No Achievements" beside a port.** | That port has no achievement mod, or its version cannot load mods. |
| **A port asks for Windows permission.** | It is set to run as administrator. That is the port's own setting. |
| **Achievement pictures are missing.** | Save the PSNProfiles page again as "Webpage, Complete" after it has fully loaded. |
| **Claude Theft Auto pictures do not download or open.** | The site that hosts them sometimes blocks programs: try again later. If Windows cannot open them, install "WebP Image Extensions" from the Microsoft Store. |

## Not fully tested yet

- Unlock popups were tested with sample unlocks, not yet with an unlock earned while playing.
- Nerr, Shadder and MiniXS are recognised by file name only.
- Steam's Big Picture mode was not tested.

If you try one of these, please [say how it went](https://github.com/m0nxyz/vicedeck/issues/new/choose).
