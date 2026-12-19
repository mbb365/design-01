/*
 * "Needs code" switches: in the tokens lab these were code changes inside
 * Home Assistant's own components. A plugin can't change that code, so it adds
 * the same CSS to each component's shadow root while it runs (the way
 * card-mod does). Every rule reads a new --ha-* setting with Home Assistant's
 * own value as the fallback, so with a switch off nothing changes.
 *
 * This list is also the front-end to-do list: each entry is a component that
 * needs these settings built in.
 */

import { WARMTH_BAR } from "./tones";

const TILE_CORNER =
  "var(--ha-tile-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))";
const TILE_CORNER_TALL = `var(--ha-tile-border-radius-tall, ${TILE_CORNER})`;
const AUTOMATION_CORNER =
  "var(--ha-automation-row-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))";

const automationRow = `
  ha-card {
    border-radius: ${AUTOMATION_CORNER};
  }
`;
const automationList = `
  .sortable-ghost {
    border-radius: ${AUTOMATION_CORNER};
  }
`;
const sectionContainer = `
  .section-container.has-background {
    padding: var(--ha-section-padding, var(--ha-space-2));
    --ha-section-inner-gap: var(--ha-section-background-gap);
    /* a coloured section is a card: tiles inside a card have no edge */
    --ha-tile-edge-width: 0px;
  }
  .section-container.align-background {
    margin-top: var(--ha-section-padding, var(--ha-space-2));
    margin-bottom: var(--ha-section-padding, var(--ha-space-2));
  }
`;
const waInput = `
  .input::part(label) {
    position: var(--ha-input-label-position, absolute);
    margin-bottom: var(--ha-input-label-gap, 0);
    font-size: var(--ha-input-label-font-size, var(--ha-font-size-m));
  }
  .input::part(base) {
    border-top-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-top-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-bottom-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border-bottom-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border: var(--ha-input-border, none);
    font-size: var(--ha-input-font-size, inherit);
  }
  .input::part(hint) {
    min-height: var(--ha-input-hint-min-height, var(--ha-space-5));
  }
`;

export const PATCHES: Record<string, string> = {
  /* tiles: corner, head padding, icon size, controls */
  "ha-tile-container": `
    .background {
      border-radius: ${TILE_CORNER};
    }
    :host([d01-tall]) .background {
      border-radius: ${TILE_CORNER_TALL};
    }
    .content:not(.vertical) {
      padding: var(--ha-tile-head-padding, 0 10px);
    }
    /* vertical content layout keeps Home Assistant's centred stack (icon,
       name, state); with controls it takes the rule's 12 all round and 12 down
       to the controls */
    :host([d01-tall]) .content.vertical {
      padding: var(--ha-tile-head-padding-vertical-tall, 10px var(--ha-space-2));
    }
    :host([d01-tall]) .content:not(.vertical) {
      padding: var(--ha-tile-head-padding-tall, var(--ha-tile-head-padding, 0 10px));
      align-items: var(--ha-tile-head-align, center);
      flex-grow: var(--ha-tile-head-grow, 1);
      min-height: var(--ha-tile-head-min-height, var(--row-height, 56px));
      /* head + gap to the controls as one box that gives way, so the padding
         round the tile stays equal when the tile is shorter */
      box-sizing: content-box;
      height: var(--ha-tile-head-height-tall, auto);
      /* Home Assistant gives the head flex-basis 0, which ignores the height
         above and squashes the head to nothing; take the height instead */
      flex-basis: auto;
      flex-shrink: 1;
    }
    :host([d01-tall]) ::slotted([slot="features"]) {
      margin-top: auto;
    }
    ::slotted([slot="features"]) {
      padding: var(--ha-tile-features-padding, 0 var(--ha-space-3) var(--ha-space-3) var(--ha-space-3));
    }
  `,
  "hui-tile-card": `
    ha-card {
      border-radius: ${TILE_CORNER};
    }
    ha-card:has(ha-tile-container[d01-tall]) {
      border-radius: ${TILE_CORNER_TALL};
    }
    /* tiles have no edge line (Matt, 2 Dec); cards keep the 0.4 hairline */
    :host([d01~="tiles"]) ha-card {
      --ha-card-border-width: var(--ha-tile-edge-width, 0px);
    }
    /* a device that's on is a soft tint of its colour with a
       richer icon; its controls take the same colour; an alert is solid red */
    :host([d01~="colours"][d01-tone="on"]) ha-card {
      --tile-color: var(--d01-rgb) !important;
      --ha-tile-icon-fill: var(--d01-soft);
      --ha-tile-icon-glyph: var(--d01-ink);
    }
    :host([d01~="colours"][d01-tone="alert"]) ha-card {
      --ha-tile-icon-fill: #e53935;
      --ha-tile-icon-glyph: #ffffff;
    }
  `,
  /* badges without a state colour of their own were the accent blue */
  "hui-entity-badge": `
    :host([d01~="colours"]) ha-badge.active {
      --badge-color: var(--primary-text-color);
    }
  `,
  /* a slider's fill can be a gradient (the brightness bar) */
  "ha-control-slider": `
    .slider .slider-track-bar {
      background-image: var(--ha-control-slider-fill-image, none);
    }
  `,
  "hui-light-brightness-card-feature": `
    :host([d01~="colours"]) ha-control-slider {
      --ha-control-slider-fill-image: var(--d01-bar, none);
    }
  `,
  /* the warmth bar: the brightness amber at the warm end */
  "hui-light-color-temp-card-feature": `
    :host([d01~="colours"]) ha-control-slider {
      --control-slider-background: linear-gradient(to right, ${WARMTH_BAR});
    }
    :host([d01~="colours"]) ha-control-slider:dir(rtl) {
      --control-slider-background: linear-gradient(to left, ${WARMTH_BAR});
    }
  `,
  "hui-home-summary-card": `
    :host([d01~="colours"]) ha-card {
      --ha-tile-icon-glyph: var(--d01-sum-ink, var(--primary-text-color));
    }
    :host([d01~="colours"]) ha-card.alert {
      --ha-tile-icon-fill: #e53935;
      --ha-tile-icon-glyph: #ffffff;
    }
  `,  /* an area tile is a tile with a Space (two rows or more): corner 28 on the
     card, its hover layer and its header, so they all match (the card was
     36 and the hover 24, so the hover's corners stuck out) */
  "hui-area-card": `
    :host([d01~="tiles"]) ha-card {
      --ha-tile-border-radius: var(--ha-tile-border-radius-tall);
      --ha-card-border-radius: var(--ha-tile-border-radius-tall);
      border-radius: var(--ha-tile-border-radius-tall);
      /* tiles have no edge line (Tile layout rule), unless Tile edge is on */
      --ha-card-border-width: var(--ha-tile-edge-width, 0px);
    }
    /* the area's own icon stays bare, as in Home Assistant: it isn't a
       button and doesn't toggle anything (Matt, 6 Dec) */
    ha-tile-icon {
      --d01-icon-bare: 1;
    }
  `,
  /* the coloured icons on the Settings page were fixed circles: give them
     the icon button's shape */
  "ha-config-navigation-list": `
    :host([d01~="icons"]) .icon-background {
      border-radius: var(--ha-icon-button-border-radius, var(--ha-border-radius-circle));
    }
  `,
  /* the button bar in popups (light modes, fan modes…): a Segments control,
     44 tall, corner 16; the picked one a 36 box, corner 12, card fill, text
     colour (it was a 48 pill with a sliding 40 circle in the text colour) */
  "ha-icon-button-group": `
    :host([d01~="segments"]) {
      height: var(--ha-segments-height, 48px);
      border-radius: var(--ha-segments-border-radius, var(--ha-border-radius-4xl));
      background-color: var(--ha-color-form-background, rgba(139, 145, 151, 0.1));
    }
    :host([d01~="segments"]) .thumb {
      width: 36px;
      height: 36px;
      top: calc(50% - 18px);
      margin-left: 2px;
      border-radius: calc(var(--ha-segments-border-radius, 16px) - var(--ha-segments-padding, 4px));
      background-color: var(--card-background-color);
    }
  `,
  "ha-icon-button-toggle": `
    :host([d01~="segments"][selected]) ha-button::part(base) {
      color: var(--primary-text-color);
    }
    :host([d01~="segments"]) ha-button::part(base)::before {
      height: 36px;
      width: 36px;
      border-radius: calc(var(--ha-segments-border-radius, 16px) - var(--ha-segments-padding, 4px));
      background-color: var(--card-background-color);
    }
  `,
  "ha-tile-icon": `
    :host {
      --tile-icon-size: var(--ha-tile-icon-size, 36px);
    }
    /* Figma Icon button: a solid box (grey at rest, the light's colour when
       on, red for an alert) with its own glyph colour */
    .container.background {
      isolation: isolate;
    }
    .container.background::before {
      background-color: var(--ha-tile-icon-fill, var(--tile-icon-color));
      opacity: var(--ha-tile-icon-fill-opacity, var(--tile-icon-opacity));
      z-index: -1;
    }
    .container ::slotted([slot="icon"]),
    .container ha-icon,
    .container ha-svg-icon {
      color: var(--ha-tile-icon-glyph, var(--tile-icon-color));
    }
    /* icons you can't tap (summaries) have no grey box (Matt, 6 Dec): only
       the soft 3D shading below, when Soft icon chips is on */
    :host([d01~="colours"]) .container:not(.background):not(:has(img)) {
      isolation: isolate;
    }
    :host([d01~="colours"]) .container:not(.background):not(:has(img))::before {
      content: "";
      position: absolute;
      inset: 0;
      background-color: transparent;
      z-index: -1;
    }
    @container style(--d01-icon-bare: 1) {
      .container:not(.background)::before {
        display: none;
      }
    }
    /* demo icon chips: soft 3D, a lit top edge and the icon's own colour
       along the base (only on boxes that aren't buttons) */
    :host([d01~="colours"][d01~="softChips"]) .container:not(.background):not(:has(img))::before {
      background-image: linear-gradient(180deg, var(--ha-icon-soft-top), transparent);
      box-shadow:
        inset 0 1px 0 var(--ha-icon-soft-edge),
        inset 0 -1px 0 color-mix(in srgb, var(--d01-sum-ink, var(--ha-tile-icon-glyph, currentColor)) 3%, transparent),
        inset 0 -3px 6px color-mix(in srgb, var(--d01-sum-ink, var(--ha-tile-icon-glyph, currentColor)) 3.5%, transparent);
    }
  `,
  "hui-card-features": `
    :host {
      --feature-height: var(--ha-card-feature-height, 42px);
    }
  `,

  /* a row of view buttons (calendar, history…) drawn as Segments */
  "ha-button-toggle-group": `
    :host([d01~="segments"]) wa-button-group {
      box-sizing: border-box;
      padding: var(--ha-segments-padding);
      border-radius: var(--ha-segments-border-radius);
      background: var(--ha-color-form-background);
      border: 0.4px solid var(--divider-color);
    }
    :host([d01~="segments"]) wa-button-group::part(base) {
      gap: var(--ha-segments-padding);
    }
    /* Figma Segments: only the selected segment has a fill (the card's) */
    :host([d01~="segments"]) ha-button {
      --wa-color-neutral-fill-normal: transparent;
      --wa-color-neutral-on-normal: var(--secondary-text-color);
      --wa-color-neutral-fill-loud: var(--card-background-color);
      --wa-color-neutral-on-loud: var(--primary-text-color);
      --ha-button-height: calc(var(--ha-segments-height) - 2 * var(--ha-segments-padding));
      --_button-start-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-start-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
    }
  `,

  /* calendar: the floating Add event button nests in the card's corner */
  /* card titles: Home Assistant only has a setting for the size */
  "ha-card": `
    .card-header,
    :host ::slotted(.card-header) {
      font-weight: var(--ha-card-title-font-weight, var(--ha-font-weight-normal));
      line-height: var(--ha-card-title-line-height, var(--ha-line-height-condensed));
      letter-spacing: var(--ha-card-title-letter-spacing, -0.012em);
    }
    /* a card that ends in a list of rows keeps its 12 padding below the
       last row, so the words don't sit on the bottom edge */
    /* a card of setting rows: rows 12 in from the card's sides (the card's
       padding), 12 under the last */
    :host([d01~="rows"]) ::slotted([d01-row]) {
      display: block;
      margin-inline: var(--ha-space-3, 12px);
      --ha-row-item-padding-inline: var(--ha-space-4, 16px);
    }
    :host([d01~="rows"]) ::slotted([d01-last-row]) {
      margin-bottom: var(--ha-space-3, 12px);
    }
    /* Figma Favourites card (View=Board): card padding 14 on top, 10 at the
       sides; title row 28 tall and 18 in, so the title starts 28 in; 10 above
       the rows. On the 4 px scale: card 12 + title row inset 16 = 28 in;
       16 above and below the 19.8 line = 52 to the rows */
    :host([d01~="titles"]) .card-header,
    :host([d01~="titles"]) ::slotted(.card-header) {
      padding: var(--ha-space-4, 16px) calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px)) var(--ha-space-4, 16px);
    }
  `,
  /* a card of rows: each line of data is a one-row tile (as in the
     Favourites card), 12 in from the card, 8 apart. Section titles, dividers
     and lines of buttons aren't lines of data: Home Assistant's own */
  "hui-entities-card": `
    :host([d01~="titles"]) .card-content {
      padding: var(--ha-space-3, 12px);
    }
    :host([d01~="titles"]) .card-header + .card-content,
    :host([d01~="titles"]) .card-header ~ #states {
      padding-top: 0;
      margin-top: 0;
    }
    #states > div:not(:has(> hui-section-row, > hui-divider-row, > hui-buttons-row)) {
      padding: var(--ha-entity-row-padding, 0px);
      min-height: var(--ha-entity-row-min-height, auto);
      border-radius: var(--ha-entity-row-border-radius, 0);
      display: var(--ha-entity-row-display, block);
      flex-direction: column;
      justify-content: center;
      box-sizing: border-box;
    }
    /* a line highlights on hover like a tile does: the grey of an off tile
       at 4% */
    :host([d01~="rows"]) #states > div:not(:has(> hui-section-row, > hui-divider-row, > hui-buttons-row)) {
      transition: background-color 180ms ease-in-out;
    }
    :host([d01~="rows"]) #states > div:not(:has(> hui-section-row, > hui-divider-row, > hui-buttons-row)):hover {
      background-color: color-mix(in srgb, var(--state-inactive-color, #969696) 4%, transparent);
    }
  `,
  /* Figma Icon button › State=Opens on rows: tapping the row opens its popup */
  "state-badge": `
    @container style(--ha-state-badge-ink: text) {
      ha-state-icon:not([data-domain="light"][data-state="on"]) {
        color: var(--primary-text-color) !important;
        filter: none !important;
      }
    }
  `,
  /* Figma Row › Head: 12 between the icon and the words */
  "hui-generic-entity-row": `
    :host([d01~="icons"]) state-badge:not(.has-image):not(.has-media-image) {
      border-radius: var(--ha-icon-button-border-radius, 50%);
      background: var(--ha-icon-opens-fill);
      --ha-state-badge-ink: text;
    }
    /* a row's icon isn't a button (the row opens its popup): no box, only the
       soft shading, like a summary icon (Matt, 10 Dec) */
    :host([d01~="icons"][d01~="softChips"]) state-badge:not(.has-image):not(.has-media-image) {
      background-color: transparent;
      background-image: linear-gradient(180deg, var(--ha-icon-soft-top), transparent);
      box-shadow:
        inset 0 1px 0 var(--ha-icon-soft-edge),
        inset 0 -1px 0 color-mix(in srgb, currentColor 3%, transparent),
        inset 0 -3px 6px color-mix(in srgb, currentColor 3.5%, transparent);
    }
    /* the icon stays in the top left corner: when a line grows taller (a
       field with its label, a slider), what's beside it grows downwards and
       the icon doesn't move to the middle (Matt, 10 Dec) */
    /* and 12 to whatever follows it, words or a field or a control, so a
       custom input isn't pressed up against the icon (Matt, 10 Dec): the gap
       belongs to the icon, not to the words */
    :host([d01~="rows"]) state-badge {
      align-self: flex-start;
      flex: none;
      margin-inline-end: var(--ha-entity-row-info-gap, 12px);
    }
    .info {
      padding-left: var(--ha-entity-row-info-gap, 16px);
      padding-inline-start: var(--ha-entity-row-info-gap, 16px);
    }
    :host([d01~="rows"]) .info {
      padding-left: 0;
      padding-inline-start: 0;
    }
  `,
  /* the media card keeps its own 16 from the edge, made for a 12 corner; with
     the 36 corner its content moves in to 28 like any card title. Icon buttons
     are bigger than their glyphs, so they're pulled out by the difference:
     the glyphs (not the buttons) line up at 28. */
  "hui-media-control-card": `
    :host([d01~="cards"]) .player {
      padding: var(--ha-space-4, 16px) calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px));
    }
    :host([d01~="cards"]) .player.no-image:not(.no-controls) {
      padding-bottom: calc(var(--ha-space-4, 16px) - 7px);
    }
    /* the ⋮ is a 40 button round a 24 glyph: 8 + 8 puts the glyph 16 down,
       level with the device icon, and 20 + 8 puts it 28 in */
    :host([d01~="cards"]) .more-info {
      top: var(--ha-space-2, 8px);
      inset-inline-end: var(--ha-space-5, 20px);
    }
    :host([d01~="cards"]) .controls {
      margin-inline-start: -7px;
      padding-inline-end: 0;
    }
    :host([d01~="cards"]) ha-icon-button.browse-media,
    :host([d01~="cards"]) ha-icon-button.join-media {
      margin-inline-end: -10px;
    }
    /* a player that's off or unavailable: Home Assistant fills the card with
       the accent and greys it out; a plain card with normal text instead.
       A playing card keeps its artwork colours */
    :host([d01~="mediaCards"]) .background.off {
      filter: none;
    }
    :host([d01~="mediaCards"]) .background.off .color-block {
      background-color: var(--card-background-color);
    }
    :host([d01~="mediaCards"]) .background.off .no-img {
      opacity: 0;
    }
    :host([d01~="mediaCards"]) .player.off {
      color: var(--primary-text-color);
    }
  `,
  "hui-history-graph-card": `
    /* the chevron makes the row 24, so 16 + 24 + 12 = 52 like any title */
    :host([d01~="titles"]) .card-header {
      padding: var(--ha-space-4, 16px) calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px)) var(--ha-space-3, 12px);
      align-items: center;
    }
    :host([d01~="titles"]) .content {
      padding: var(--ha-space-3, 12px);
    }
    :host([d01~="titles"]) .content.has-header {
      padding-top: 0;
    }
  `,
  /* Figma Weather › Condition: 18 / 1.2, 400, −1% */
  "hui-weather-forecast-card": `
    /* the °C floats beside the number in 24 kept for Roboto; Geist's °C is
       27 wide, so its edge was cut off. Keep 32 while Type is on */
    :host([d01~="type"]) .temp-attribute .temp {
      margin-right: var(--ha-space-8, 32px);
    }
    :host([d01~="titles"]) .state {
      font-size: 18px;
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
  `,
  /* Figma Section label: 18 / 1.2, 400, −1%; 16 on phones */
  "hui-heading-card": `
    .content:not(.subtitle) {
      letter-spacing: var(--ha-heading-card-title-letter-spacing, 0.1px);
    }
    @media (max-width: 600px) {
      :host([d01~="titles"]) .content:not(.subtitle) {
        font-size: 16px;
      }
    }
  `,
  "ha-full-calendar": `
    ha-button[slot="fab"]:not(.below) {
      bottom: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      right: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      inset-inline-end: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
    }
    /* only while the Calendar switch is on (the plugin marks the part) */
    :host([d01~="calendar"]) .prev,
    :host([d01~="calendar"]) .next {
      --ha-icon-button-size: 40px;
    }
    /* Figma Button: the field fill (no colour) */
    :host([d01~="calendar"]) ha-button.today {
      --wa-color-neutral-fill-normal: var(--ha-color-form-background);
      --wa-color-neutral-on-normal: var(--primary-text-color);
      --wa-color-neutral-fill-quiet: var(--ha-color-form-background);
      --wa-color-neutral-on-quiet: var(--primary-text-color);
    }
    :host([d01~="calendar"]) h1,
    :host([d01~="titles"]) h1 {
      font-size: 18px;
      font-weight: 500;
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    .ha-fc-day-row,
    .ha-fc-table-header > * {
      border-bottom-width: var(--ha-calendar-line-width, 1px);
    }
    .ha-fc-day-row > *,
    .ha-fc-table-header > * > *,
    .ha-fc-table-header > * > * > * {
      border-left-width: var(--ha-calendar-line-width, 1px);
    }
    :host([narrow]) .header {
      padding-inline: var(--ha-calendar-header-inline, 8px);
      padding-bottom: var(--ha-calendar-header-bottom, 8px);
    }
    .header > .controls:first-child {
      padding-inline-start: var(--ha-calendar-title-inset, 0px);
      padding-inline-end: var(--ha-calendar-title-inset-end, 0px);
      height: var(--ha-calendar-title-row-height, auto);
      box-sizing: border-box;
    }
    .header > .controls.buttons {
      padding-inline: var(--ha-calendar-buttons-inset, 0px);
      box-sizing: border-box;
    }
    .header > .controls:first-child h1 {
      margin-block: var(--ha-calendar-title-margin, 0.67em);
    }
    .header > .controls.buttons {
      margin-top: var(--ha-calendar-row-gap, 0px);
    }
    ha-button.below[slot="fab"] {
      margin-bottom: var(--ha-fab-offset, 0px);
      margin-inline-end: var(--ha-fab-offset, 0px);
    }
  `,
  /* the calendar page: a table on the page, top bar 20 in */
  "ha-panel-calendar": `
    ha-full-calendar {
      --calendar-header-padding: var(--ha-calendar-inset, 12px);
      --calendar-border-width: var(--ha-calendar-line-width, 1px) 0;
    }
  `,
  /* in the calendar card the card's own 8 padding is part of the distance */
  "hui-calendar-card": `
    /* no box inside the card: the grid keeps only its lines */
    ha-full-calendar {
      --calendar-border-width: var(--ha-calendar-frame-width, 1px);
    }
    ha-card {
      padding: 0 var(--ha-calendar-card-padding, 8px) var(--ha-calendar-card-padding, 8px);
    }
    ha-full-calendar {
      --ha-fab-offset: calc(var(--ha-fab-inset) - var(--ha-calendar-card-padding, 8px));
    }
    /* Figma Card: 14 on top, title row 10 in, 10 to the next row */
    :host([d01~="titles"]) ha-card {
      padding-top: var(--ha-space-3, 12px);
    }
    :host([d01~="titles"]) ha-full-calendar {
      --ha-calendar-header-inline: 0px;
      --ha-calendar-header-bottom: var(--ha-space-3, 12px);
      /* the title row of a card of rows: 28 tall, title 18 in (28 from the
         card edge); the arrows' glyphs end 28 from the right edge too */
      --ha-calendar-title-row-height: 28px;
      --ha-calendar-title-inset: var(--ha-space-4, 16px);
      --ha-calendar-title-inset-end: calc(var(--ha-space-4, 16px) - (var(--ha-icon-button-size, 32px) - 24px) / 2);
      --ha-calendar-buttons-inset: var(--ha-space-2, 8px);
      --ha-calendar-title-margin: 0px;
      --ha-calendar-row-gap: var(--ha-space-3, 12px);
    }
  `,

  /* coloured sections */
  "hui-sections-view": sectionContainer,
  "hui-view-sidebar": sectionContainer,
  /* an entity card takes the tile shape: 12 in from every edge, the name on
     a 40 line like a tile head */
  "hui-entity-card": `
    :host([d01~="cards"]) .header {
      padding: var(--ha-space-3, 12px) var(--ha-space-3, 12px) 0;
    }
    :host([d01~="cards"]) .info {
      padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px);
    }
  `,
  "hui-grid-section": `
    :host {
      --row-gap: var(--ha-section-inner-gap, var(--ha-section-grid-row-gap, 8px));
      --column-gap: var(--ha-section-inner-gap, var(--ha-section-grid-column-gap, 8px));
    }
    /* Favourites card / Summaries card: one card, padding 12, rows inside
       without a fill of their own; no title */
    :host([d01~="groupFavourites"][d01-group="favourites"]),
    :host([d01~="groupSummaries"][d01-group="summaries"]) {
      background: var(--ha-card-background, var(--card-background-color));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color));
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      padding: var(--ha-space-3, 12px);
      --column-gap: var(--ha-space-2, 8px);
    }
    :host([d01~="groupFavourites"][d01-group="favourites"]) .card,
    :host([d01~="groupSummaries"][d01-group="summaries"]) .card {
      /* tiles inside a card have no edge (Tile edge) */
      --ha-tile-edge-width: 0px;
      --ha-card-background: transparent;
      --ha-card-border-width: 0px;
      --ha-card-box-shadow: none;
    }
    /* favourites and summaries: rows 8 apart, the same in both cards */
    :host([d01~="groupFavourites"][d01-group="favourites"]),
    :host([d01~="groupSummaries"][d01-group="summaries"]) {
      --row-gap: var(--ha-space-2, 8px);
    }
    :host([d01~="groupFavourites"][d01-group="favourites"]) .card:has(hui-heading-card),
    :host([d01~="groupSummaries"][d01-group="summaries"]) .card:has(hui-heading-card) {
      display: none;
    }
  `,

  /* a section's handle and menu in edit mode: the strip took the section's
     corner (34 on a 36-tall strip = a dome). With the rules it's two icon
     buttons, so its top corners are the icon button's (16) and the buttons
     are the rule's 40 */
  "hui-section-edit-mode": `
    :host([d01~="sections"]) .section-actions {
      border-radius: var(--ha-icon-button-border-radius, 16px) var(--ha-icon-button-border-radius, 16px) 0 0;
    }
    :host([d01~="icons"]) .section-actions {
      height: var(--ha-icon-button-size, 36px);
      --ha-icon-button-size: var(--ha-section-actions-button-size, 36px);
      --mdc-icon-size: var(--ha-section-actions-icon-size, 20px);
    }
    :host([d01~="icons"]) .handle {
      padding: var(--ha-space-2, 8px);
    }
  `,

  /* tables */
  "ha-data-table": `
    :host {
      --_cell-padding-inline: var(--ha-table-cell-padding, 16px);
      --_row-height: var(--ha-table-row-height, var(--data-table-row-height, 52px));
    }
    :host([narrow]) {
      --_cell-padding-inline: var(--ha-table-cell-padding, 8px);
    }
    .mdc-data-table__row {
      height: var(--_row-height);
    }
    .group-header {
      height: var(--_row-height);
    }
    lit-virtualizer.grouped {
      scroll-padding-top: var(--_row-height);
    }
    .mdc-data-table__row,
    :host(:not([narrow])) .mdc-data-table__header-row {
      padding-left: calc(var(--_inset-left) + var(--ha-table-inset, 0px));
      padding-right: calc(var(--_inset-right) + var(--ha-table-inset, 0px));
    }
  `,

  /* popups */
  "ha-dialog-header": `
    .header-bar {
      padding: var(--ha-dialog-header-padding, 0 var(--ha-space-1));
    }
    .header-content {
      padding: var(--ha-dialog-header-content-padding, 10px var(--ha-space-1));
      min-height: var(--ha-dialog-header-min-height, var(--ha-space-12));
    }
    @media all and (min-width: 450px) and (min-height: 500px) {
      .header-bar {
        padding: var(--ha-dialog-header-padding, 0 var(--ha-space-2));
      }
    }
  `,

  /* fields */
  "ha-input": `
    ${waInput}
    :host([appearance="material"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-top, var(--ha-space-5));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label) {
      color: var(--ha-input-label-focus-color, var(--primary-color));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label),
    :host([appearance="material"]) wa-input.has-value::part(label),
    :host([type="date"]) wa-input::part(label),
    :host([type="color"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-raised-top, var(--ha-space-3));
      font-size: var(--ha-input-label-font-size, var(--ha-font-size-xs));
    }
    wa-input::part(base) {
      height: var(--ha-input-height, 56px);
    }
    :host([appearance="outlined"]) wa-input::part(base) {
      border: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-quiet));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-md));
    }
    :host([appearance="material"]) ::part(base)::after {
      height: var(--ha-input-underline-height, 1px);
    }
    /* a fixed prefix ("light.") lines up with the value */
    .prefix.inset {
      margin-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
    :host([appearance="material"]:focus-within) wa-input::part(base)::after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
    :host(:focus-within) wa-input::part(base) {
      border-color: var(--ha-input-focus-border-color, var(--primary-color));
      box-shadow: var(--ha-input-focus-ring, none);
    }
    wa-input.invalid:not([disabled])::part(base) {
      border-color: var(--ha-input-invalid-border-color, inherit);
    }
    wa-input::part(input) {
      padding-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
  `,
  "ha-textarea": waInput,
  /* an entity's Settings form: fields 16 apart */
  "entity-registry-settings-editor": `
    ha-input,
    ha-icon-picker,
    ha-select,
    ha-area-picker {
      margin: var(--ha-form-field-gap, var(--ha-space-2)) 0;
    }
  `,
  /* the labels box under a device's or entity's settings */
  "ha-labels-picker": `
    ha-chip-set {
      background-color: var(--ha-input-background, var(--mdc-text-field-fill-color));
      border: var(--ha-input-border, none);
      border-bottom: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-normal));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm) var(--ha-border-radius-sm) 0 0);
    }
  `,
  "ha-picker-field": `
    .field {
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
      border-end-end-radius: var(--ha-input-border-radius, 0);
      border-end-start-radius: var(--ha-input-border-radius, 0);
      border: var(--ha-input-border, none);
      font-size: var(--ha-input-font-size, inherit);
    }
    ha-combo-box-item {
      --ha-combo-box-item-min-height: var(--ha-input-height, 56px);
      --ha-combo-box-item-two-line-min-height: var(--ha-input-height, 56px);
    }
    .field:after {
      height: var(--ha-input-underline-height, 1px);
    }
    .field:focus-within {
      border-color: var(--ha-input-focus-border-color, transparent);
    }
    .field:focus-within:after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
  `,

  /* automation and script editors */
  "ha-automation-row": `
    .row {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
      min-height: var(--ha-automation-row-min-height, 48px);
      align-items: var(--ha-automation-row-align, flex-start);
      border-radius: ${AUTOMATION_CORNER};
    }
    .link {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
    }
    .leading-icon-wrapper {
      padding-top: var(--ha-automation-row-icon-offset, var(--ha-space-3));
    }
    :host(:not([building-block])) .leading-icon-wrapper {
      flex: none;
      box-sizing: border-box;
      width: var(--ha-automation-row-icon-box, auto);
      height: var(--ha-automation-row-icon-box, auto);
      border-radius: var(--ha-automation-row-icon-box-radius, 0);
      background: var(--ha-automation-row-icon-box-background, none);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    ::slotted([slot="header"]) {
      margin: 0 var(--ha-automation-row-gap, var(--ha-space-3));
    }
  `,
  "ha-automation-action-row": automationRow,
  "ha-automation-condition-row": automationRow,
  "ha-automation-condition-trigger": automationRow,
  "ha-automation-option-row": automationRow,
  "ha-automation-trigger-row": automationRow,
  "ha-script-field-row": automationRow,
  "ha-automation-action": automationList,
  "ha-automation-condition": automationList,
  "ha-automation-option": automationList,
  "ha-automation-trigger": automationList,

  /* list rows: the hover takes the row corner, so it nests in the card */
  ...Object.fromEntries(
    [
      "ha-list-item-base",
      "ha-list-item-button",
      "ha-list-item-option",
      "ha-list-item-value",
      "ha-list-item-switch",
      "ha-media-player-browse-list-item",
    ].map((tag) => [
      tag,
      `:host {
        --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-sm));
      }`,
    ]),
  ),

  /* the side menu is left as Home Assistant has it: the list and icon button
     settings above don't reach it ("initial" = Home Assistant's own value) */
  "ha-sidebar": `
    :host {
      --ha-icon-button-size: initial;
      --ha-icon-button-border-radius: initial;
      --ha-list-row-border-radius: initial;
    }
    ha-list-nav {
      --ha-list-padding: initial;
      --ha-list-gap: initial;
    }
    ha-list-item-button {
      --ha-row-item-gap: initial;
    }
  `,

  /* map: people / devices / zones sheet */
  "hui-map-overview": `
    .panel {
      --avatar-size: var(--ha-list-avatar-size, 48px);
      --sheet-padding: var(--ha-sheet-padding, var(--ha-space-3));
      --segments-padding: var(--ha-segments-padding, var(--ha-space-1));
      --segments-radius: var(--ha-segments-border-radius, var(--ha-border-radius-lg));
      padding: var(--sheet-padding);
      border-radius: var(--ha-sheet-border-radius, var(--ha-border-radius-xl));
    }
    .panel.sheet {
      --sheet-bottom-space: max(var(--sheet-padding), var(--safe-area-inset-bottom));
      padding-top: var(--ha-space-7);
      padding-right: max(var(--sheet-padding), var(--safe-area-inset-right));
      padding-bottom: var(--sheet-bottom-space);
      padding-left: max(var(--sheet-padding), var(--safe-area-inset-left));
    }
    .tabs {
      padding: var(--segments-padding);
      border-radius: var(--segments-radius);
    }
    .tablist {
      gap: var(--segments-padding);
    }
    .tabs .pill {
      --segment-width: calc((100% - (var(--tab-count) + 1) * var(--segments-padding)) / var(--tab-count));
      inset-block: var(--segments-padding);
      inset-inline-start: calc(var(--segments-padding) + var(--tab-index) * (var(--segment-width) + var(--segments-padding)));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    .tabs button {
      min-height: calc(var(--ha-segments-height, 0px) - 2 * var(--segments-padding));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    ha-list-base {
      margin-top: var(--ha-sheet-gap, var(--ha-space-2));
    }
    ha-list-item-button {
      border-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-row-item-gap: var(--ha-list-row-gap, var(--ha-space-3));
      --ha-row-item-padding-inline: var(--ha-list-row-padding, var(--ha-space-2));
    }
    .avatar,
    .activity-icon {
      border-radius: var(--ha-list-avatar-border-radius, var(--ha-border-radius-lg));
    }
  `,
};

/* the page font: Home Assistant's page template types Roboto in directly */
export const PAGE_CSS = `
  body {
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
`;
