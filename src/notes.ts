/*
 * What each switch changes, in plain words: was → now. For "Needs code"
 * switches, the files in Home Assistant's frontend that need the change.
 */

const REPO = "https://github.com/home-assistant/frontend/blob/dev/";

export interface Note {
  /** what, was, now */
  was: [string, string, string][];
  /** files in home-assistant/frontend that need the change */
  code?: string[];
}

export const codeLink = (path: string) => `${REPO}${path}`;

export const NOTES: Record<string, Note> = {
  colours: {
    was: [
      ["Page (dark)", "#111111", "#090909"],
      ["Card (dark)", "#1C1C1C", "#222222"],
      ["Text (dark)", "#E1E1E1", "#D9D9D9"],
      ["Muted text (dark)", "#9B9B9B", "#969696"],
      ["Page (light)", "#FAFAFA", "#EEEBE8"],
      ["Card (light)", "#FFFFFF", "#FBF9F6"],
      ["Text (light)", "#212121", "#26221E"],
      ["Accent", "#009AC7", "#03A9F4, both modes"],
      ["Light that's on", "its colour at 20% behind the icon", "a soft tint of its colour (55% white) with a richer icon; a white light uses amber 255 170 0, not its kelvin peach"],
      ["Other devices that are on", "their colour at 20%", "the same soft tint of their kind's colour: climate, covers, media, fans, switches…"],
      ["Controls on a tile that's on", "Home Assistant's colour (white lights: kelvin peach)", "the same colour as the icon"],
      ["Brightness bar (white light)", "flat #FFAA00", "gradient #FFC247 → #FFAA00"],
      ["Warmth bar", "Home Assistant's kelvin colours (peach to blue)", "#FFAA00, #FFC247, warm white #FFF7EE, cool #D7E7FF"],
      ["Alerts (smoke, leak, unlocked, triggered…)", "red at 20%", "solid red #E53935 chip, white icon"],
      ["Tile icon at rest", "its colour at 20%", "solid grey chip #3A3A3A dark / #E6E6E6 light, icon in the text colour"],
      ["Summaries", "coloured icon, no chip", "no chip, icon in its colour (dark enough to read), only the soft 3D shading"],
      ["Badge icons with no state colour (sensors)", "accent blue", "the text colour"],
    ],
    code: [
      "src/components/tile/ha-tile-icon.ts",
      "src/panels/lovelace/cards/hui-tile-card.ts",
      "src/panels/lovelace/badges/hui-entity-badge.ts",
      "src/components/ha-control-slider.ts",
      "src/panels/lovelace/card-features/hui-light-brightness-card-feature.ts",
      "src/panels/lovelace/card-features/hui-light-color-temp-card-feature.ts",
    ],
  },
  type: {
    was: [
      ["Font", "Roboto", "Geist"],
      ["Room kept for the weather °C", "24 (Roboto's width)", "32 (Geist's °C is 27 wide and was cut off)"],
    ],
    code: ["src/html/_style_base.html.template"],
  },
  titles: {
    was: [
      ["Card title (entities, history, logbook…)", "24, 400", "18, 500, −2%"],
      ["Weather condition", "28", "18"],
      ["Calendar month", "24", "18, 500"],
      ["Card title place", "20 down, 16 in, 24 above the content", "16 down, 28 in (card 12 + 16), 16 above the content"],
      ["Card content", "16 in", "12 in; words 28 in, lined up with the title"],
      ["Calendar title row", "12 down, 8 in", "28 tall, 12 down, title 28 in; Today and views 20 in, 12 below"],
      ["Section label (Summaries, Favourites…)", "16, 400, line 1.6", "18, 400, line 1.2, −1% (16 on phones)"],
    ],
    code: [
      "src/panels/lovelace/cards/hui-heading-card.ts",
      "src/components/ha-card.ts",
      "src/panels/lovelace/cards/hui-weather-forecast-card.ts",
      "src/panels/calendar/ha-full-calendar.ts",
    ],
  },
  textSizes: {
    was: [
      ["Tile title", "14, line 22.4", "14, line 20"],
      ["Tile subtitle (state)", "12, line 14.4", "16, line 20"],
    ],
  },
  groupFavourites: {
    was: [
      ["Favourites", "a heading, then one card per favourite", "one card, rows inside, no heading, rows 8 apart"],
    ],
    code: [
      "src/panels/lovelace/strategies/home/home-overview-view-strategy.ts",
      "src/panels/lovelace/sections/hui-grid-section.ts",
    ],
  },
  groupSummaries: {
    was: [
      ["Summaries", "a heading, then one card per summary", "one card, rows inside, no heading, rows 8 apart"],
    ],
    code: [
      "src/panels/lovelace/strategies/home/home-overview-view-strategy.ts",
      "src/panels/lovelace/sections/hui-grid-section.ts",
    ],
  },
  homeTitle: {
    was: [
      ["Page title", "none", "house name, 52, weight 800 (36 on phones)"],
      ["Greeting", "20 bold, the only title", "16 grey, above the house name"],
      ["Edit overview", "Welcome message", "Welcome message + House name"],
    ],
    code: [
      "src/panels/lovelace/strategies/home/home-overview-view-strategy.ts",
      "src/panels/home/dialogs/dialog-edit-home.ts",
      "src/data/frontend.ts",
    ],
  },
  shadows: {
    was: [["Shadows", "soft", "none"]],
  },
  grid: {
    was: [
      ["Row height", "56", "56 (unchanged)"],
      ["Space between cards side by side", "8", "16"],
      ["Space between sections", "32 across, 24 down", "16"],
      ["Space between rows of cards", "8", "8 (unchanged, so as much fits on screen)"],
    ],
  },
  sections: {
    was: [
      ["Corner", "16", "36"],
      ["Padding", "8", "12"],
      ["Space between cards inside", "8", "12"],
      ["Strip holding a section's handle and menu (edit mode)", "the section's corner (a dome)", "top corners 16, like the buttons in it"],
    ],
    code: [
      "src/panels/lovelace/sections/section-container.ts",
      "src/panels/lovelace/sections/hui-grid-section.ts",
    ],
  },
  cards: {
    was: [
      ["Corner, card that holds tiles", "12", "36"],
      ["Corner, any other card", "12", "Tile shape: 24 one row tall, 28 taller"],
      ["Entity card from the edge", "16 sides, 8 top", "12 all round, like a tile"],
      ["Edge", "1", "0.4"],
      ["Media card content from the edge", "16", "28, like card titles (icons line up by their glyph)"],
    ],
    code: ["src/panels/lovelace/cards/hui-media-control-card.ts"],
  },
  tiles: {
    was: [
      ["Corner, one row", "12", "24"],
      ["Corner, with controls", "12", "28"],
      ["Edge", "1 line", "none (cards keep their 0.4 line)"],
      ["Area tile corners (card, hover)", "card 36, hover 24", "28, all matching"],
      ["Icon", "36", "40"],
      ["Padding, one row", "10 sides", "8 all round (icon corner 16 + 8 = tile corner 24)"],
      ["Padding, with controls", "10 sides, 0 top", "12 all round, inside a card too (icon corner 16 + 12 = corner 28)"],
      ["Controls", "42 tall", "44 tall"],
      ["Space between controls", "12", "12"],
      ["Space between rows of cards", "8", "8 (unchanged), so a two-row tile is 120: 12 + 40 + 12 + 44 + 12"],
    ],
    code: [
      "src/components/tile/ha-tile-container.ts",
      "src/panels/lovelace/cards/hui-tile-card.ts",
      "src/components/tile/ha-tile-icon.ts",
      "src/panels/lovelace/card-features/hui-card-features.ts",
    ],
  },
  icons: {
    was: [
      ["Size", "48", "40"],
      ["Shape", "round", "corner 16"],
      ["Tile icon shape", "round", "corner 16"],
      ["Settings page icons (coloured)", "round", "corner 16"],
      ["Section handle and menu (edit mode)", "36 buttons, 20 icons", "40 buttons, 24 icons"],
      ["Icon in a row (entities card)", "bare, in its state colour", "40 box, corner 16, faint fill, text colour (lights that are on keep their colour)"],
    ],
    code: [
      "src/components/entity/state-badge.ts",
      "src/panels/lovelace/components/hui-generic-entity-row.ts",
    ],
  },
  controls: {
    was: [["Corner", "12", "16"]],
  },
  segments: {
    was: [
      ["Height", "set by the content", "44"],
      ["Corner", "12", "16"],
      ["Each segment's corner", "8", "12"],
      ["Selected segment", "blue", "card fill"],
      ["Button bar in popups (light modes…)", "48 pill, picked one a 40 circle in the text colour", "44, corner 16; picked one a 36 box, corner 12, card fill"],
    ],
    code: [
      "src/panels/lovelace/cards/map/hui-map-overview.ts",
      "src/components/ha-button-toggle-group.ts",
    ],
  },
  buttons: {
    was: [
      ["Height", "40", "44"],
      ["Shape", "pill", "corner 16"],
    ],
  },
  switch: {
    was: [
      ["Size", "48 × 24", "40 × 24"],
      ["Knob", "18", "20"],
    ],
  },
  inputs: {
    was: [
      ["Height", "56", "44"],
      ["Shape", "underlined, no corners", "corner 16, 0.4 hairline"],
      ["Label", "inside the field", "above it, 12, 8 apart"],
      ["Focus", "blue underline", "blue ring"],
      ["Search", "40, corner 10", "44, corner 16"],
      ["Space between fields", "8", "16"],
      ["Empty warning area", "28", "0"],
    ],
    code: [
      "src/components/input/wa-input-mixin.ts",
      "src/components/input/ha-input.ts",
      "src/components/ha-picker-field.ts",
      "src/components/ha-labels-picker.ts",
      "src/panels/config/entities/entity-registry-settings-editor.ts",
    ],
  },
  rows: {
    was: [
      ["Row height", "48", "56"],
      ["Padding", "12 / 16", "12 sides; the 56 height centres the content (8 above and below a 40 icon)"],
      ["Gap", "16", "12"],
      ["Corner (and hover)", "4", "24"],
      ["List inside its card", "0", "12 in"],
      ["Rows in a settings card", "on the card's edge", "12 in from the card's sides, words 28 in (like the title)"],
      ["Intro text in a settings card", "16 in", "28 in, lined up with the title and rows"],
      ["Space under the last row of a card (settings, profile)", "0", "12"],
      ["Map pictures", "48, corner 12", "40, corner 16"],
      ["Icon in a taller line (a field with its label, a slider)", "centred, the field right against it", "stays top left (8 in, 8 down), 12 to the field; the line grows downwards"],
      ["Entities card lines of data", "40 tall, 8 apart, words 16 from the icon", "one-row tiles like the Favourites card: 56 tall, padding 8 all round, corner 24, 8 apart, value on the right, words 12 from the icon, highlight on hover like a tile"],
    ],
    code: [
      "src/components/item/ha-list-item-base.ts",
      "src/panels/lovelace/cards/map/hui-map-overview.ts",
    ],
  },
  tables: {
    was: [
      ["Row height", "52 / 60 / 72", "56"],
      ["Cell padding", "16", "12"],
      ["Content from the edge", "16", "24"],
      ["Line between rows", "1", "0.4"],
    ],
    code: ["src/components/data-table/ha-data-table.ts"],
  },
  automationRows: {
    was: [
      ["Corner", "12 (36 with Cards on)", "24"],
      ["Height", "48", "56"],
      ["Padding", "12", "12"],
      ["Icon", "bare, at the top", "40 box, corner 16, centred"],
    ],
    code: [
      "src/components/automation/ha-automation-row.ts",
      "src/panels/config/automation/styles.ts",
    ],
  },
  tileEdge: {
    was: [["Tile edge", "none (Tile layout)", "0.4 hairline on a tile on its own, like cards; none on a tile inside a card"]],
    code: ["src/components/tile/ha-tile-container.ts"],
  },
  softChips: {
    was: [
      ["Icon that isn't a button in a row", "flat faint box", "no box: only a touch lighter at the top, a lit top edge and a faint shade along the base in the icon's colour, like a summary icon"],
      ["Summary icon", "bare", "no box, only the soft 3D shading (lit top edge, faint shade along the base in the icon's colour)"],
      ["Area card's own icon", "bare", "bare, no box (it isn't a button and toggles nothing)"],
    ],
    code: ["src/components/tile/ha-tile-icon.ts", "src/components/entity/state-badge.ts"],
  },
  mediaCards: {
    was: [
      ["Player off or unavailable", "accent fill turned grey, faded film icon, white text", "plain card, normal text"],
    ],
    code: ["src/panels/lovelace/cards/hui-media-control-card.ts"],
  },
  calendar: {
    was: [
      ["Lines", "1", "0.4"],
      ["Box inside the card", "edge, corner 4", "none"],
      ["Card padding", "8", "12"],
      ["Add event from the card's corner", "24", "16"],
      ["Buttons and views", "blue", "neutral"],
      ["Arrows", "32", "40"],
      ["Title", "24", "18"],
      ["Top bar on its page", "12 in", "20 in"],
    ],
    code: [
      "src/panels/calendar/ha-full-calendar.ts",
      "src/panels/lovelace/cards/hui-calendar-card.ts",
      "src/panels/calendar/ha-panel-calendar.ts",
      "src/resources/fullcalendar-theme.ts",
    ],
  },
  popups: {
    was: [
      ["Corner", "20", "36"],
      ["Padding", "24", "20"],
      ["Header sides", "4–8", "20"],
      ["Header height", "48", "40"],
      ["Space between parts (map sheet)", "8", "16"],
      ["Map sheet corner", "16", "36"],
    ],
    code: [
      "src/components/ha-dialog-header.ts",
      "src/panels/lovelace/cards/map/hui-map-overview.ts",
    ],
  },
  stripPopups: {
    was: [["Cards inside popups", "background and edge", "none"]],
  },
};
