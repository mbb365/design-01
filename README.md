# Design 01

Design 01's rules as on/off switches on your own Home Assistant. Flip a switch and your own pages change straight away, so you can see what each rule does and what it breaks.

Your switches are kept in your browser only. Nothing changes for anyone else in your home, and nothing is saved to Home Assistant.

## Install

1. In Marketplace (it used to be called HACS), open the menu → **Custom repositories**, add `https://github.com/mbb365/design-01` with the type **Dashboard**, and download **Design 01**.
2. So it loads on every page (settings too, not only dashboards), add this to `configuration.yaml` and restart Home Assistant:

   ```yaml
   frontend:
     extra_module_url:
       - /hacsfiles/design-01/design-01.js
   ```

3. If Marketplace added a `design-01.js` resource (Settings → Dashboards → ⋮ → Resources), delete it, so Design 01 doesn't load twice.
4. Reload the page. The **Design 01** button is at the bottom centre. Turn the switches on in its panel; some, like Text sizes, start off.

Updates from Marketplace show on the next reload, with no hard refresh needed.

**Installed it before 1 Dec 2026, when it was called "homecore-switches"?** Change the line in `configuration.yaml` to the one above. The old one points at a file that no longer exists.

To remove it, delete those lines and uninstall it in Marketplace.

## What the switches do

The switches are in four groups: **Look** (colours, font, shadows), **Layout** (grid, sections, cards, tiles), **Parts** (icon buttons, controls, buttons, switch, fields, segments) and **Lists and popups** (rows, tables, automation rows, popups, cards inside popups).

Each switch has a tag:

- **Works now**: uses settings Home Assistant already has. A theme could do this today.
- **Needs code**: Home Assistant has no setting for it yet. The plugin adds it while it runs, so you can see it; front-end has to build it properly.

Tap a tag to see the values and what isn't covered yet.

**Basics** shows the switches. **All** adds:

- **Hold to see the original**: hold the button to see Home Assistant as it is, let go to see Design 01.
- **Show what changes**: outlines everything a switch changed, for a moment.
- **For front-end**: shows the setting names and copies the full front-end list.

Popups in Home Assistant block the rest of the page. To use the switches while a popup is open, open the panel in its own window with the button next to the close button.

<!-- was-now:start -->
## What changes (was → now)

Was = Home Assistant today. Now = with the switch on. Spacing uses Home Assistant's own `--ha-space-*` steps (4, 8, 12, 16, 20, 24…).

### Look

**Shadows** (Works now)

| | Was | Now |
|---|---|---|
| Shadows | soft | none |

**Colours** (Needs code)

| | Was | Now |
|---|---|---|
| Page (dark) | #111111 | #090909 |
| Card (dark) | #1C1C1C | #222222 |
| Text (dark) | #E1E1E1 | #D9D9D9 |
| Muted text (dark) | #9B9B9B | #969696 |
| Page (light) | #FAFAFA | #EEEBE8 |
| Card (light) | #FFFFFF | #FBF9F6 |
| Text (light) | #212121 | #26221E |
| Accent | #009AC7 | #03A9F4, both modes |
| Light that's on | its colour at 20% behind the icon | a soft tint of its colour (55% white) with a richer icon; a white light uses amber 255 170 0, not its kelvin peach |
| Other devices that are on | their colour at 20% | the same soft tint of their kind's colour: climate, covers, media, fans, switches… |
| Controls on a tile that's on | Home Assistant's colour (white lights: kelvin peach) | the same colour as the icon |
| Brightness bar (white light) | flat #FFAA00 | gradient #FFC247 → #FFAA00 |
| Warmth bar | Home Assistant's kelvin colours (peach to blue) | #FFAA00, #FFC247, warm white #FFF7EE, cool #D7E7FF |
| Alerts (smoke, leak, unlocked, triggered…) | red at 20% | solid red #E53935 chip, white icon |
| Tile icon at rest | its colour at 20% | solid grey chip #3A3A3A dark / #E6E6E6 light, icon in the text colour |
| Summaries | coloured icon, no chip | no chip, icon in its colour (dark enough to read), only the soft 3D shading |
| Badge icons with no state colour (sensors) | accent blue | the text colour |

**Type** (Needs code)

| | Was | Now |
|---|---|---|
| Font | Roboto | Geist |
| Room kept for the weather °C | 24 (Roboto's width) | 32 (Geist's °C is 27 wide and was cut off) |

**Titles** (Needs code)

| | Was | Now |
|---|---|---|
| Card title (entities, history, logbook…) | 24, 400 | 18, 500, −2% |
| Weather condition | 28 | 18 |
| Calendar month | 24 | 18, 500 |
| Card title place | 20 down, 16 in, 24 above the content | 16 down, 28 in (card 12 + 16), 16 above the content |
| Card content | 16 in | 12 in; words 28 in, lined up with the title |
| Calendar title row | 12 down, 8 in | 28 tall, 12 down, title 28 in; Today and views 20 in, 12 below |
| Section label (Summaries, Favourites…) | 16, 400, line 1.6 | 18, 400, line 1.2, −1% (16 on phones) |

**Text sizes** (Works now)

| | Was | Now |
|---|---|---|
| Tile title | 14, line 22.4 | 14, line 20 |
| Tile subtitle (state) | 12, line 14.4 | 16, line 20 |

### Layout

**Cards** (Needs code)

| | Was | Now |
|---|---|---|
| Corner, card that holds tiles | 12 | 36 |
| Corner, any other card | 12 | Tile shape: 24 one row tall, 28 taller |
| Entity card from the edge | 16 sides, 8 top | 12 all round, like a tile |
| Edge | 1 | 0.4 |
| Media card content from the edge | 16 | 28, like card titles (icons line up by their glyph) |

**Tile layout** (Needs code)

| | Was | Now |
|---|---|---|
| Corner, one row | 12 | 24 |
| Corner, with controls | 12 | 28 |
| Edge | 1 line | none (cards keep their 0.4 line) |
| Area tile corners (card, hover) | card 36, hover 24 | 28, all matching |
| Icon | 36 | 40 |
| Padding, one row | 10 sides | 8 all round (icon corner 16 + 8 = tile corner 24) |
| Padding, with controls | 10 sides, 0 top | 12 all round, inside a card too (icon corner 16 + 12 = corner 28) |
| Controls | 42 tall | 44 tall |
| Space between controls | 12 | 12 |
| Space between rows of cards | 8 | 8 (unchanged), so a two-row tile is 120: 12 + 40 + 12 + 44 + 12 |

**Tile edge** (Needs code)

| | Was | Now |
|---|---|---|
| Tile edge | none (Tile layout) | 0.4 hairline on a tile on its own, like cards; none on a tile inside a card |

**Grid** (Works now)

| | Was | Now |
|---|---|---|
| Row height | 56 | 56 (unchanged) |
| Space between cards side by side | 8 | 16 |
| Space between sections | 32 across, 24 down | 16 |
| Space between rows of cards | 8 | 8 (unchanged, so as much fits on screen) |

**Sections** (Needs code)

| | Was | Now |
|---|---|---|
| Corner | 16 | 36 |
| Padding | 8 | 12 |
| Space between cards inside | 8 | 12 |
| Strip holding a section's handle and menu (edit mode) | the section's corner (a dome) | top corners 16, like the buttons in it |

**Grouped favourites** (Needs code)

| | Was | Now |
|---|---|---|
| Favourites | a heading, then one card per favourite | one card, rows inside, no heading, rows 8 apart |

**Grouped summaries** (Needs code)

| | Was | Now |
|---|---|---|
| Summaries | a heading, then one card per summary | one card, rows inside, no heading, rows 8 apart |

**Overview title** (Needs code)

| | Was | Now |
|---|---|---|
| Page title | none | house name, 52, weight 800 (36 on phones) |
| Greeting | 20 bold, the only title | 16 grey, above the house name |
| Edit overview | Welcome message | Welcome message + House name |

### Parts

**Icon buttons** (Needs code)

| | Was | Now |
|---|---|---|
| Size | 48 | 40 |
| Shape | round | corner 16 |
| Tile icon shape | round | corner 16 |
| Settings page icons (coloured) | round | corner 16 |
| Section handle and menu (edit mode) | 36 buttons, 20 icons | 40 buttons, 24 icons |
| Icon in a row (entities card) | bare, in its state colour | 40 box, corner 16, faint fill, text colour (lights that are on keep their colour) |

**Controls** (Works now)

| | Was | Now |
|---|---|---|
| Corner | 12 | 16 |

**Segments** (Needs code)

| | Was | Now |
|---|---|---|
| Height | set by the content | 44 |
| Corner | 12 | 16 |
| Each segment's corner | 8 | 12 |
| Selected segment | blue | card fill |
| Button bar in popups (light modes…) | 48 pill, picked one a 40 circle in the text colour | 44, corner 16; picked one a 36 box, corner 12, card fill |

**Plain media cards** (Needs code)

| | Was | Now |
|---|---|---|
| Player off or unavailable | accent fill turned grey, faded film icon, white text | plain card, normal text |

**Soft icon chips** (Needs code)

| | Was | Now |
|---|---|---|
| Icon that isn't a button in a row | flat faint box | no box: only a touch lighter at the top, a lit top edge and a faint shade along the base in the icon's colour, like a summary icon |
| Summary icon | bare | no box, only the soft 3D shading (lit top edge, faint shade along the base in the icon's colour) |
| Area card's own icon | bare | bare, no box (it isn't a button and toggles nothing) |

**Buttons** (Works now)

| | Was | Now |
|---|---|---|
| Height | 40 | 44 |
| Shape | pill | corner 16 |

**Switch** (Works now)

| | Was | Now |
|---|---|---|
| Size | 48 × 24 | 40 × 24 |
| Knob | 18 | 20 |

**Fields** (Needs code)

| | Was | Now |
|---|---|---|
| Height | 56 | 44 |
| Shape | underlined, no corners | corner 16, 0.4 hairline |
| Label | inside the field | above it, 12, 8 apart |
| Focus | blue underline | blue ring |
| Search | 40, corner 10 | 44, corner 16 |
| Space between fields | 8 | 16 |
| Empty warning area | 28 | 0 |

### Lists and popups

**Rows** (Needs code)

| | Was | Now |
|---|---|---|
| Row height | 48 | 56 |
| Padding | 12 / 16 | 12 sides; the 56 height centres the content (8 above and below a 40 icon) |
| Gap | 16 | 12 |
| Corner (and hover) | 4 | 24 |
| List inside its card | 0 | 12 in |
| Rows in a settings card | on the card's edge | 12 in from the card's sides, words 28 in (like the title) |
| Intro text in a settings card | 16 in | 28 in, lined up with the title and rows |
| Space under the last row of a card (settings, profile) | 0 | 12 |
| Map pictures | 48, corner 12 | 40, corner 16 |
| Icon in a taller line (a field with its label, a slider) | centred, the field right against it | stays top left (8 in, 8 down), 12 to the field; the line grows downwards |
| Entities card lines of data | 40 tall, 8 apart, words 16 from the icon | one-row tiles like the Favourites card: 56 tall, padding 8 all round, corner 24, 8 apart, value on the right, words 12 from the icon, highlight on hover like a tile |

**Tables** (Needs code)

| | Was | Now |
|---|---|---|
| Row height | 52 / 60 / 72 | 56 |
| Cell padding | 16 | 12 |
| Content from the edge | 16 | 24 |
| Line between rows | 1 | 0.4 |

**Automation rows** (Needs code)

| | Was | Now |
|---|---|---|
| Corner | 12 (36 with Cards on) | 24 |
| Height | 48 | 56 |
| Padding | 12 | 12 |
| Icon | bare, at the top | 40 box, corner 16, centred |

**Calendar** (Needs code)

| | Was | Now |
|---|---|---|
| Lines | 1 | 0.4 |
| Box inside the card | edge, corner 4 | none |
| Card padding | 8 | 12 |
| Add event from the card's corner | 24 | 16 |
| Buttons and views | blue | neutral |
| Arrows | 32 | 40 |
| Title | 24 | 18 |
| Top bar on its page | 12 in | 20 in |

**Popups** (Needs code)

| | Was | Now |
|---|---|---|
| Corner | 20 | 36 |
| Padding | 24 | 20 |
| Header sides | 4–8 | 20 |
| Header height | 48 | 40 |
| Space between parts (map sheet) | 8 | 16 |
| Map sheet corner | 16 | 36 |

### Cards inside popups and settings

| | Was | Now |
|---|---|---|
| Cards inside popups | background and edge | none |

## Sizes

Every size and space is on the 4 px scale except the hairline (decided 2 Dec).

| Size | Value |
|---|---|
| Control, button, field and search height | 44 (a two-row tile is 120: 12 + 40 + 12 + 44 + 12) |
| Card, section and popup corner | 36 (tile 24 + padding 12, so corners nest) |
| Tile corner | 24 one row, 28 with controls |
| Icon buttons | 40 |
| Switch | 40 × 24, knob 20 |
| Row height | 56 |
| Hairline | 0.4 (stays; on a 1x screen it can show as a faint full pixel or disappear) |
<!-- was-now:end -->

## For testing only

The "Needs code" switches add styles inside Home Assistant's own parts. A Home Assistant update can break one of them; if a switch stops working after an update, report it.
