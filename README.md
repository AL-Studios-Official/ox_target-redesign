# ox_target Redesign

A new UI for [ox_target](https://github.com/communityox/ox_target) by **AL-Studios**. Free.

Only the UI is changed. The Lua is the same as the original ox_target 1.18.1, so every script, target and zone you already have keeps working.

<p>
  <img src=".github/images/01-vehicle.png" height="260" alt="Vehicle options">
  <img src=".github/images/03-zones.png" height="260" alt="Zone options">
</p>

## Features
- Every option is its own keycap next to the eye instead of one big dark panel
- Hovered option turns into a light key and presses down when you click it
- The eye lights up when you look at something
- Light on performance: no blur filters, animations only move and fade elements
- One colour in `web/theme.css` changes the icon colour, with ready examples in the file
- `iconColor` set in your scripts still works
- Long option names get cut so the menu doesn't break
- Geist font from Google Fonts, falls back to the included Inter when offline

## Installation
**Full resource (recommended)**
1. Download the latest release (or the repo) and stop your server.
2. Replace your `ox_target` folder with this one. The folder **must be named `ox_target`**, so rename it if it's called `ox_target-redesign-main` or similar.
3. Make sure `ox_lib` starts before `ox_target` and start the server.

**UI only (keep your own ox_target)**
1. Copy the `web` folder over the `web` folder in your ox_target.
2. `restart ox_target`

Works on ox_target 1.x versions that use the same NUI events (`visible`, `setTarget`, `leftTarget`, `select`).

## Changing the colour
Open `web/theme.css` and change `--accent-rgb` (format `R G B`, no commas). The file has examples for purple, blue, red and orange. Then `restart ox_target`.

<p>
  <img src=".github/images/05-theme-purple.png" height="170" alt="Purple">
  <img src=".github/images/06-theme-blue.png" height="170" alt="Blue">
  <img src=".github/images/07-theme-red.png" height="170" alt="Red">
  <img src=".github/images/08-theme-orange.png" height="170" alt="Orange">
</p>

## Requirements
- [ox_lib](https://github.com/communityox/ox_lib)

## Credits and licenses
- ox_target © Overextended, MIT License (see [`LICENSE`](LICENSE))
- Geist font by Vercel, SIL Open Font License 1.1 (loaded from Google Fonts)
- Inter font by Rasmus Andersson, SIL Open Font License 1.1 (see [`web/fonts/LICENSE.txt`](web/fonts/LICENSE.txt))
- Icons: Font Awesome Free (loaded from jsDelivr)
- UI design and code in `web/`: AL-Studios

More free scripts: [al-studios.store](https://al-studios.store) · [Discord](https://discord.gg/udrjhGT4H3)
