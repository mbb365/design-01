/* Design 01 rules as switches: values from the rules doc and the Figma Components page. */

export interface DesignRule {
  key: string;
  name: string;
  rule: string;
  vars: Record<string, string>;
  misses?: string;
  font?: boolean;
  /** starts off for everyone (experiments) */
  off?: boolean;
  /** extra variables per colour mode */
  dark?: Record<string, string>;
  light?: Record<string, string>;
}

export const RULES: DesignRule[] = [
  {
    key: "cards",
    name: "Cards",
    rule: "Corner 36, hairline edge 0.4",
    vars: {
      "--ha-card-border-radius": "36px",
      "--ha-card-border-width": "0.4px",
    },
    misses:
      "Card padding is fixed in each card (the Titles switch sets it to 12 for the cards it covers). Tiles keep the card corner unless Tile layout is on.",
  },
  {
    key: "icons",
    name: "Icon buttons",
    rule: "40 × 40, corner 16",
    vars: {
      "--ha-icon-button-size": "40px",
      "--ha-icon-button-border-radius": "16px",
      "--ha-tile-icon-border-radius": "16px",
      // a section's handle and menu in edit mode: 40 buttons, 24 icons
      "--ha-section-actions-button-size": "40px",
      "--ha-section-actions-icon-size": "24px",
    },
    // Figma Icon button › State=Opens: the faint fill, glyph in the text colour
    dark: { "--ha-icon-opens-fill": "rgba(255, 255, 255, 0.08)" },
    light: { "--ha-icon-opens-fill": "rgba(38, 34, 30, 0.06)" },
    misses:
      "54 components set their own icon button size. Tile icons follow Tile layout. Icons in entity rows get the Opens look (faint fill, text-colour glyph) through new code; a light that is on keeps its colour.",
  },
  {
    key: "tiles",
    name: "Tile layout",
    rule: "One row: corner 24, padding 8 all round, icon 40. With controls: corner 28, padding 16 all round, head at the top, controls 44 tall and 12 apart. No edge line. 16 between rows of cards, so a two-row tile is 128 (16 + 40 + 12 + 44 + 16) whatever Grid is set to",
    vars: {
      // a card two rows tall is 56 + this gap + 56, so the tile's inside only
      // adds up with 16 here; it lives with the tiles, not with Grid
      "--ha-section-grid-row-gap": "var(--ha-space-4, 16px)",
      "--ha-tile-border-radius": "24px",
      "--ha-tile-border-radius-tall": "28px",
      "--ha-tile-icon-size": "40px",
      // one row: 8 all round (56 = 8 + 40 + 8), so corner 24 = icon corner 16 + 8
      "--ha-tile-head-padding": "0 var(--ha-space-2, 8px)",
      "--ha-tile-head-padding-tall": "var(--ha-space-4, 16px) var(--ha-space-4, 16px) 0",
      "--ha-tile-head-height-tall": "calc(40px + var(--ha-space-3, 12px))",
      // vertical content layout with controls: stays a centred stack, 16
      // round the tile, 12 down to the controls
      "--ha-tile-head-padding-vertical-tall": "var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px)",
      "--ha-tile-head-align": "flex-start",
      "--ha-tile-head-grow": "0",
      "--ha-tile-head-min-height": "0px",
      "--ha-tile-features-padding": "0 var(--ha-space-4, 16px) var(--ha-space-4, 16px)",
      "--ha-card-feature-gap": "var(--ha-space-3, 12px)",
      "--ha-card-feature-height": "44px",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-tile-border-radius(-tall), --ha-tile-icon-size, --ha-tile-head-padding(-tall, -vertical-tall), --ha-tile-head-height-tall (head 40 + 12 gap, gives way when the tile is shorter so the padding stays 16 all round), --ha-tile-head-align, --ha-tile-head-grow, --ha-tile-head-min-height, --ha-tile-features-padding, --ha-card-feature-height.",
  },
  {
    key: "tileEdge",
    name: "Tile edge",
    rule: "A tile on its own gets the 0.4 hairline edge, like cards; a tile inside a card (the Favourites or Summaries card, a coloured section) has none (off: no edge anywhere)",
    off: true,
    vars: {
      "--ha-tile-edge-width": "0.4px",
    },
    misses:
      "Uses a new token added in this lab only: --ha-tile-edge-width. Tiles otherwise take the card edge.",
  },
  {
    key: "controls",
    name: "Controls",
    rule: "Corner 16 (tracks, buttons, segments)",
    vars: {
      "--ha-card-features-border-radius": "16px",
    },
    misses:
      "Controls in more-info set their own corner. Card control height follows Tile layout.",
  },
  {
    key: "grid",
    name: "Grid",
    rule: "Rows 56 (Home Assistant's own); 16 between cards side by side and between sections. The 16 between rows comes with Tile layout, as it sets how tall a card of several rows is",
    vars: {
      "--ha-section-grid-row-height": "56px",
      "--ha-section-grid-column-gap": "var(--ha-space-4, 16px)",
      "--ha-view-sections-column-gap": "var(--ha-space-4, 16px)",
      "--ha-view-sections-row-gap": "var(--ha-space-4, 16px)",
    },
  },
  {
    key: "sections",
    name: "Sections",
    rule: "A coloured section is a card: corner 36, padding 12, cards 12 apart",
    vars: {
      "--ha-section-border-radius": "36px",
      "--ha-section-padding": "var(--ha-space-3, 12px)",
      "--ha-section-background-gap": "var(--ha-space-3, 12px)",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-section-padding, --ha-section-background-gap. The colour stays the one picked for the section.",
  },
  {
    key: "shadows",
    name: "Shadows",
    rule: "None; edges are the 0.4 hairline",
    vars: {
      "--ha-box-shadow-s": "none",
      "--ha-box-shadow-m": "none",
      "--ha-box-shadow-l": "none",
    },
    misses:
      "Components that write their own shadow instead of using these three keep it.",
  },
  {
    key: "segments",
    name: "Segments",
    rule: "44 tall, corner 16, 4 padding, each segment corner 12",
    vars: {
      "--ha-segments-height": "44px",
      "--ha-segments-border-radius": "16px",
      "--ha-segments-padding": "var(--ha-space-1, 4px)",
    },
    misses:
      "Uses new tokens added in this lab only (map page so far): --ha-segments-height, --ha-segments-border-radius, --ha-segments-padding.",
  },
  {
    key: "rows",
    name: "Rows",
    rule: "Rows 56 tall (8 above and below a 40 icon, 12 at the sides), corner 24, gap 12, picture 40 with corner 16. Entities card lines of data are one-row tiles: padding 8 all round, 8 apart, value on the right. The icon stays in the top left with 12 to whatever follows it (words, a field, a control); a taller line grows downwards, the icon never moves to the middle",
    vars: {
      "--ha-list-row-border-radius": "24px",
      "--ha-list-row-padding": "var(--ha-space-3, 12px)",
      "--ha-list-row-gap": "var(--ha-space-3, 12px)",
      "--ha-list-avatar-size": "40px",
      "--ha-list-avatar-border-radius": "16px",
      // every list (settings, popups): 12 inside its card, rows 56 (8 + 40 + 8)
      "--ha-list-padding": "var(--ha-space-3, 12px)",
      "--ha-row-item-min-height": "56px",
      // 4 above and below, so two-line rows (42 of text) still come out 56
      "--ha-row-item-padding-block": "var(--ha-space-1, 4px)",
      "--ha-row-item-padding-inline": "var(--ha-space-3, 12px)",
      "--ha-row-item-gap": "var(--ha-space-3, 12px)",
      // entities card lines are one-row tiles, like the Favourites card: 56
      // tall (8 + 40 + 8), padding 8 all round, corner 24, 8 apart, no fill,
      // value on the right; icon 12 from the words
      "--ha-entity-row-padding": "var(--ha-space-2, 8px)",
      "--ha-entity-row-min-height": "56px",
      "--ha-entity-row-display": "flex",
      "--ha-entity-row-border-radius": "24px",
      "--entities-card-row-gap": "var(--ha-space-2, 8px)",
      "--ha-entity-row-info-gap": "var(--ha-space-3, 12px)",
    },
    misses:
      "Uses new tokens added in this lab only (map page so far): --ha-list-row-border-radius, --ha-list-row-padding, --ha-list-row-gap, --ha-list-avatar-size, --ha-list-avatar-border-radius.",
  },
  {
    key: "tables",
    name: "Tables",
    rule: "Rows 56, content 24 in, cells 12 each side, hairline 0.4 between rows (corners unchanged)",
    vars: {
      "--ha-table-row-height": "56px",
      "--ha-table-cell-padding": "var(--ha-space-3, 12px)",
      "--ha-table-inset": "var(--ha-space-3, 12px)",
      "--data-table-row-border-width": "0.4px",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-table-row-height (wins over the 52 / 60 / 72 each page sets), --ha-table-cell-padding, --ha-table-inset. The header row stays 56.",
  },
  {
    key: "automationRows",
    name: "Automation rows",
    rule: "Figma Row: corner 24, 56 tall, padding 12, icon in a 40 box (corner 16), 12 to the title",
    vars: {
      "--ha-automation-row-border-radius": "24px",
      "--ha-automation-row-min-height": "56px",
      "--ha-automation-row-padding": "var(--ha-space-3, 12px)",
      "--ha-automation-row-gap": "var(--ha-space-3, 12px)",
      "--ha-automation-row-align": "center",
      "--ha-automation-row-icon-offset": "0px",
      "--ha-automation-row-icon-box": "40px",
      "--ha-automation-row-icon-box-radius": "16px",
      "--ha-automation-row-icon-box-background":
        "var(--ha-color-fill-neutral-quiet-resting)",
    },
    misses:
      "Triggers, conditions, actions, options and script fields. Uses new tokens added in this lab only: --ha-automation-row-border-radius, -min-height, -padding, -gap, -align, -icon-offset, -icon-box, -icon-box-radius, -icon-box-background. Before, the rows took the card corner, so with Cards on they became pills.",
  },
  {
    key: "calendar",
    name: "Calendar",
    rule: "On its page a table: no card, 0.4 lines, top bar 20 in. As a card: padding 12, Add event 16 from the corner",
    vars: {
      "--ha-calendar-line-width": "0.4px",
      "--ha-calendar-frame-width": "0px",
      "--ha-calendar-inset": "var(--ha-space-5, 20px)",
      "--ha-calendar-card-padding": "var(--ha-space-3, 12px)",
      "--ha-fab-inset": "var(--ha-space-4, 16px)",
    },
    misses:
      "Uses new tokens: --ha-calendar-line-width, --ha-calendar-inset, --ha-calendar-card-padding, --ha-fab-inset. The week and list views keep their own lines.",
  },
  {
    key: "mediaCards",
    name: "Plain media cards",
    rule: "A media player that's off or unavailable is a plain card with normal text; a playing one keeps its artwork colours",
    vars: {},
    misses:
      "The media card fills an off player with the accent and turns it grey; it has no setting for that.",
  },
  {
    key: "softChips",
    name: "Soft icon chips",
    rule: "An icon that isn't a button gets a soft 3D look: a touch lighter at the top, a lit top edge and a faint shade along the base in the icon's colour. In a row or a summary it has no box, only the shading (a button keeps its fill); the area card's own icon stays bare",
    vars: {
      "--ha-icon-soft-top": "rgba(255, 255, 255, 0.03)",
      "--ha-icon-soft-edge": "rgba(255, 255, 255, 0.0375)",
    },
    misses:
      "Home Assistant's icon boxes are flat and have no setting for a lit edge or shade.",
  },
  {
    key: "popups",
    name: "Popups",
    rule: "Corner 36, padding 20, gap 16",
    vars: {
      "--ha-dialog-border-radius": "36px",
      "--ha-bottom-sheet-border-radius": "36px",
      "--dialog-content-padding": "var(--ha-space-5, 20px)",
      "--ha-sheet-border-radius": "36px",
      "--ha-sheet-padding": "var(--ha-space-5, 20px)",
      "--ha-sheet-gap": "var(--ha-space-4, 16px)",
      "--ha-dialog-header-padding": "var(--ha-space-5, 20px) var(--ha-space-5, 20px) 0",
      "--ha-dialog-header-content-padding": "var(--ha-space-1, 4px) 0 var(--ha-space-1, 4px) var(--ha-space-3, 12px)",
      "--ha-dialog-header-min-height": "40px",
    },
    misses:
      "Uses new tokens added in this lab only: --ha-sheet-border-radius, --ha-sheet-padding, --ha-sheet-gap (map sheet), --ha-dialog-header-padding, --ha-dialog-header-content-padding, --ha-dialog-header-min-height (every dialog header).",
  },
  {
    key: "buttons",
    name: "Buttons",
    rule: "44 tall, corner 16, padding 0 16",
    vars: {
      "--ha-button-height": "44px",
      "--ha-button-border-radius": "16px",
    },
    misses:
      "The bright fill only once the action can go ahead is behaviour, not a theme setting. Every button size becomes 44.",
  },
  {
    key: "switch",
    name: "Switch",
    rule: "40 × 24, knob 20",
    vars: {
      "--ha-switch-width": "40px",
      "--ha-switch-size": "24px",
      "--ha-switch-thumb-size": "20px",
    },
    misses:
      "The D-shaped knob and the on colour (accent, white knob) aren't theme settings.",
  },
  {
    key: "inputs",
    name: "Fields",
    rule: "Figma Input: label above (12, muted, 8 gap), field 44, corner 16, hairline, text 16 centred; focus blue ring, error red edge",
    vars: {
      "--wa-form-control-height": "44px",
      "--wa-form-control-border-radius": "16px",
      "--ha-input-search-height": "44px",
      "--ha-input-search-border-radius": "16px",
      "--ha-input-height": "44px",
      "--ha-input-border-radius": "16px",
      "--ha-input-border": "0.4px solid var(--divider-color)",
      "--ha-input-background": "var(--ha-color-form-background)",
      // fields 16 apart
      "--ha-form-field-gap": "var(--ha-space-4, 16px)",
      "--ha-input-padding-bottom": "0px",
      "--ha-input-underline-height": "0px",
      "--ha-input-underline-focus-height": "0px",
      "--ha-input-focus-border-color": "var(--primary-color)",
      "--ha-input-font-size": "16px",
      "--ha-input-label-position": "static",
      "--ha-input-label-top": "0px",
      "--ha-input-label-raised-top": "0px",
      "--ha-input-label-gap": "var(--ha-space-2, 8px)",
      "--ha-input-label-font-size": "12px",
      "--ha-input-label-focus-color": "var(--secondary-text-color)",
      "--ha-input-value-offset": "0px",
      "--ha-input-focus-ring": "0 0 0 1px var(--primary-color)",
      "--ha-input-invalid-border-color": "var(--error-color)",
    },
    misses:
      "Search height and corner already have tokens. The rest uses new tokens added in this lab only: --ha-input-height, --ha-input-border-radius, --ha-input-border, --ha-input-underline-height, --ha-input-underline-focus-height, --ha-input-focus-border-color, --ha-input-font-size, --ha-input-label-top, --ha-input-label-raised-top. --ha-input-label-position, -label-gap, -label-font-size, -label-focus-color, -value-offset, -focus-ring, -invalid-border-color. Pickers (area, entity…) still float their label inside: their label is part of the row, not before the box.",
  },
  {
    key: "colours",
    name: "Colours",
    rule: "Page, card and text colours; #03A9F4 the one accent; icon chips: grey at rest, a soft tint of the device's colour with a richer icon while on, red for alerts",
    vars: {
      "--primary-color": "#03a9f4",
      "--ha-color-primary-40": "#03a9f4",
      "--ha-color-primary-50": "#03a9f4",
      "--rgb-primary-color": "3, 169, 244",
      // tile icons: Figma Icon button › Rest = solid grey box, glyph in the text colour
      "--ha-tile-icon-fill": "var(--ha-icon-rest-fill)",
      "--ha-tile-icon-glyph": "var(--primary-text-color)",
      "--ha-tile-icon-fill-opacity": "1",
    },
    dark: {
      "--primary-background-color": "#090909",
      "--card-background-color": "#222222",
      "--ha-dialog-surface-background": "#222222",
      "--ha-color-form-background": "#2b2b2b",
      "--primary-text-color": "#d9d9d9",
      "--secondary-text-color": "#969696",
      "--divider-color": "rgba(255, 255, 255, 0.14)",
      // Figma color/text/danger, color/bg/icon
      "--error-color": "#ff7777",
      "--ha-color-danger-text": "#ff7777",
      "--ha-icon-rest-fill": "#3a3a3a",
      "--state-icon-color": "#d9d9d9",
      "--state-inactive-color": "#969696",
    },
    light: {
      "--primary-background-color": "#eeebe8",
      "--card-background-color": "#fbf9f6",
      "--ha-dialog-surface-background": "#fbf9f6",
      "--ha-color-form-background": "#f3efea",
      "--primary-text-color": "#26221e",
      "--secondary-text-color": "#6a625a",
      "--divider-color": "rgba(38, 34, 30, 0.12)",
      "--error-color": "#b42a2a",
      "--ha-color-danger-text": "#b42a2a",
      "--ha-icon-rest-fill": "#e6e6e6",
      "--state-icon-color": "#26221e",
      "--state-inactive-color": "#6a625a",
    },
    misses:
      "The greyer title colour for names (light mode) has no single theme setting. The icon chip needs code: --ha-tile-icon-fill, --ha-tile-icon-glyph, --ha-tile-icon-fill-opacity, plus a tint and ink for each device's colour (tones.ts).",
  },
  {
    key: "type",
    name: "Type",
    rule: "Geist only",
    vars: {
      "--ha-font-family-body": "Geist, sans-serif",
      "--ha-font-family-heading": "Geist, sans-serif",
    },
    misses:
      "The page font was fixed to Roboto in the HTML template, so dialogs and anything else that inherits it stayed Roboto. The lab's template now reads --ha-font-family-body (a code change).",
    font: true,
  },
  {
    key: "titles",
    name: "Titles",
    rule: "Card titles 18 / 1.1, 500, −2%; section labels and weather condition 18 / 1.2, 400, −1% (labels 16 on phones)",
    vars: {
      "--ha-card-header-font-size": "18px",
      "--ha-heading-card-title-font-size": "18px",
      "--ha-heading-card-title-font-weight": "400",
      "--ha-heading-card-title-line-height": "1.2",
      "--ha-heading-card-title-letter-spacing": "-0.01em",
      "--ha-card-title-font-weight": "500",
      "--ha-card-title-line-height": "1.1",
      "--ha-card-title-letter-spacing": "-0.02em",
    },
    misses:
      "Card titles: only the size has a setting today (--ha-card-header-font-size). Section labels (heading cards) have settings for size, weight and line height. Uses new tokens: --ha-card-title-font-weight, --ha-card-title-line-height, --ha-card-title-letter-spacing, --ha-heading-card-title-letter-spacing. The weather and calendar cards draw their own titles.",
  },
  {
    key: "textSizes",
    name: "Text sizes",
    rule: "Tile title 14 / 20, subtitle 16 / 20 (the Head in Figma)",
    vars: {
      "--ha-tile-info-primary-font-size": "14px",
      "--ha-tile-info-primary-line-height": "20px",
      "--ha-tile-info-secondary-font-size": "16px",
      "--ha-tile-info-secondary-line-height": "20px",
    },
    misses:
      "Uses Home Assistant's own tile text settings. Lines of text drawn outside a tile (entity rows, settings lists) keep their sizes.",
    off: true,
  },
  {
    key: "groupFavourites",
    name: "Grouped favourites",
    rule: "Overview: favourites in one card; padding 12, rows 8 apart without their own fill, no title",
    vars: {},
    misses:
      "The overview strategy puts each favourite in its own card under a heading. Figma's Home page draws one Favourites card.",
  },
  {
    key: "groupSummaries",
    name: "Grouped summaries",
    rule: "Overview: summaries in one card; padding 12, rows 8 apart without their own fill, no title",
    vars: {},
    misses:
      "The overview strategy puts each summary in its own card under a heading. Figma's Home page draws one Summaries card.",
  },
  {
    key: "homeTitle",
    name: "Overview title",
    rule: "Greeting 16 grey, then the house name 52 / 1.05, 800, −5.5% (36 on phones), 8 apart",
    vars: {},
    misses:
      "Overview has no page title. Edit overview › Personalize gets a House name switch next to Welcome message.",
  },
];

/* ---------- how the panel shows the rules ---------- */

/*
 * "Works now" = everything this switch shows uses settings Home Assistant
 * already has, so a theme could ship it today. "Needs code" = what you see
 * only works because this lab added something to Home Assistant's code.
 * `todo` is the plain-words detail shown when the tag is tapped.
 */
export type GroupKey = "look" | "layout" | "parts" | "lists";
export interface RuleInfo {
  group: GroupKey;
  changes: string;
  works: boolean;
  todo?: string;
}
export const GROUPS: { key: GroupKey; name: string }[] = [
  { key: "look", name: "Look" },
  { key: "layout", name: "Layout" },
  { key: "parts", name: "Parts" },
  { key: "lists", name: "Lists and popups" },
];
export const INFO: Record<string, RuleInfo> = {
  colours: {
    group: "look",
    changes: "Page, card, text and state colours; one blue",
    works: false,
    todo: "Page and text colours are settings Home Assistant has. The icon chip (grey at rest, a soft tint of the device's colour when on) needs code. Not covered yet: the greyer colour for names in light mode.",
  },
  titles: {
    group: "look",
    changes: "Card titles and section labels: size and place",
    works: false,
    todo: "Card titles only have a setting for size; section labels have all but letter spacing. The weather and calendar cards draw their own titles.",
  },
  groupFavourites: {
    group: "layout",
    changes: "Overview: favourites in one card",
    works: false,
    todo: "The overview builds each favourite as its own card under a heading.",
  },
  groupSummaries: {
    group: "layout",
    changes: "Overview: summaries in one card",
    works: false,
    todo: "The overview builds each summary as its own card under a heading.",
  },
  homeTitle: {
    group: "layout",
    changes: "Overview: house name as the page title, greeting above",
    works: false,
    todo: "Overview has no page title, and Edit overview has no House name switch.",
  },
  textSizes: {
    group: "look",
    changes: "Tile title and subtitle sizes",
    works: true,
    todo: "Not covered yet: lines of text outside tiles (entity rows, settings lists).",
  },
  type: {
    group: "look",
    changes: "Font: Geist everywhere",
    works: false,
    todo: "The page font was fixed to Roboto, so popups ignored the font setting. One line of code fixes it.",
  },
  shadows: {
    group: "look",
    changes: "Shadows under cards and menus",
    works: true,
    todo: "Not covered yet: parts that draw their own shadow.",
  },
  grid: {
    group: "layout",
    changes: "Row height, space between cards",
    works: true,
  },
  sections: {
    group: "layout",
    changes: "Corners, padding, space between cards",
    works: false,
    todo: "Home Assistant has no setting for the padding inside a coloured section or the space between its cards.",
  },
  cards: {
    group: "layout",
    changes: "Corners, edge",
    works: true,
    todo: "Not covered yet: the 10 padding inside a card. Each card sets its own. Tiles copy the card corner unless Tile layout is on.",
  },
  tiles: {
    group: "layout",
    changes: "Corners, padding, icon size, control height",
    works: false,
    todo: "Tiles have no settings of their own for corner, padding, icon size or control height.",
  },
  tileEdge: {
    group: "layout",
    changes: "Tiles on their own: 0.4 hairline edge; inside a card: none",
    works: false,
    todo: "Tiles have no edge setting of their own; they take the card's.",
  },
  icons: {
    group: "parts",
    changes: "Size, corners; row icons in a faint box",
    works: false,
    todo: "Size and corners are settings Home Assistant has. The box behind icons in rows (entities card) needs code. Not covered yet: 54 parts set their own icon button size.",
  },
  controls: {
    group: "parts",
    changes: "Corners of tile controls",
    works: true,
    todo: "Not covered yet: controls in more-info popups set their own corners.",
  },
  buttons: {
    group: "parts",
    changes: "Height, corners",
    works: true,
    todo: "Not covered yet: the bright fill only once a button's action can go ahead.",
  },
  switch: {
    group: "parts",
    changes: "Size",
    works: true,
    todo: "Not covered yet: the D-shaped knob and the on colour.",
  },
  inputs: {
    group: "parts",
    changes: "Height, corners, edge, label above",
    works: false,
    todo: "Only the search field's height and corner have settings. The rest of the field needs new settings. Pickers (area, entity) still put the label inside.",
  },
  segments: {
    group: "parts",
    changes: "Height, corners, padding",
    works: false,
    todo: "Segments have no settings of their own (done on the map page so far).",
  },
  rows: {
    group: "lists",
    changes: "Corners, padding, spacing, picture size",
    works: false,
    todo: "Every list's inset, row height, padding and gap work now. The row corner (24, so the hover nests in the card) needs a new setting, and so does the map's list.",
  },
  tables: {
    group: "lists",
    changes: "Row height, padding, lines",
    works: false,
    todo: "Only the line between rows has a setting. Each page sets its own row height.",
  },
  automationRows: {
    group: "lists",
    changes: "Corners, height, padding, icon",
    works: false,
    todo: "Triggers, conditions and actions took the card corner, so they became pills. They need settings of their own.",
  },
  calendar: {
    group: "lists",
    changes: "Lines, inset, card padding, Add event",
    works: false,
    todo: "Follows the table rule on its own page and the card rule on a dashboard. Home Assistant has no settings for the calendar's lines, inset or card padding, or for where Add event sits.",
  },
  softChips: {
    group: "parts",
    changes: "Icons that aren't buttons: soft 3D box, as in the demo",
    works: false,
    todo: "Home Assistant's icon boxes are flat. There is no setting for the lit edge and shade.",
  },
  mediaCards: {
    group: "parts",
    changes: "Media card when the player is off: plain card, not grey",
    works: false,
    todo: "The media card fills an off player with the accent and turns it grey. There is no setting for that.",
  },
  popups: {
    group: "lists",
    changes: "Corners, padding, header",
    works: false,
    todo: "Popup corners work now. The header, close button and sheet padding need new settings.",
  },
};
/* the card remover, shown as a switch in Lists and popups. "No cards in
   settings" is off for now (Matt, 10 Dec) */
export const STRIP: {
  key: "stripPopups" | "stripSettings";
  name: string;
  changes: string;
  todo: string;
}[] = [
  {
    key: "stripPopups",
    name: "No cards in popups",
    changes: "Cards inside popups",
    todo: "The lab removes these with a script. Each popup needs its cards taken out in code.",
  },
];
