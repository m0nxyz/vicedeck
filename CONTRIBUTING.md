# Contributing

Bug reports, new ports and fixes are welcome. There is nothing to install except Node.js 22 or newer.

## Add a port

Add one line to `PORTS` in `lib/ports.mjs`:

```js
{name: 'My Port', exe: /^my-port\.exe$/i},
```

| Field | When you need it |
|---|---|
| `only` | another program uses the same file name: check for a file only this port has |
| `args` | the port needs arguments to start the game directly |
| `script` | the port starts through a PowerShell script |
| `problem` | it needs setup first: return a short reason, or `''` when it is ready |

Take these from the port's own documentation or files, not from a guess.

## Before you open a pull request

- Run `node --test tests/test.mjs`.
- If you changed `lib/panel.js`, run `node gta6-steam.mjs autostart` and look at the page in Steam, small and maximised.
- Do not add game files, ports or Rockstar artwork.
- Keep the credits in `NOTICE`.
- What you add is released under the same license as ViceDeck, the GNU GPL version 3 or later.
