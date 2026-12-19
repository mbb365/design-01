/*
 * Design 01: Design 01's rules as on/off switches on your own
 * Home Assistant.
 *
 * - "Works now" switches only set Home Assistant's own theme settings.
 * - "Needs code" switches also need styles inside Home Assistant's parts; the
 *   plugin adds those while it runs (patches.ts). Front-end builds them for real.
 *
 * Switches are kept in this browser only (localStorage), so nothing changes
 * for anyone else in the home.
 */
import { html, nothing, render, type TemplateResult } from "lit";
import { refreshHomeTitle, setupHomeTitle } from "./home-title";
import { NOTES, codeLink } from "./notes";
import { summaryInk, toneFor, type EntityState } from "./tones";
import { PAGE_CSS, PATCHES } from "./patches";
import {
  GROUPS,
  INFO,
  RULES,
  STRIP,
  type GroupKey,
} from "./rules";

const VERSION = "0.3.14";

declare global {
  interface Window {
    __design01?: string;
  }
}

/* ---------- settings ---------- */

interface Settings {
  open: boolean;
  rules: Record<string, boolean>;
  stripPopups: boolean;
  stripSettings: boolean;
  mode: "basics" | "all";
  flash: boolean;
  showNames: boolean;
  /** the Design 01 button at the bottom of the page */
  showButton: boolean;
}

const KEY = "design-01";
/* someone who installs it sees Design 01 straight away: every rule on, cards
 * out of popups, cards kept on settings pages */
const DEFAULTS: Settings = {
  open: true,
  rules: Object.fromEntries(RULES.map((r) => [r.key, !r.off])),
  stripPopups: true,
  stripSettings: false,
  mode: "basics",
  flash: true,
  showNames: false,
  showButton: true,
};

const load = (): Settings => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    const saved = JSON.parse(raw) as Partial<Settings>;
    // a switch added in a newer version starts as the default (on)
    return {
      ...DEFAULTS,
      ...saved,
      rules: { ...DEFAULTS.rules, ...saved.rules },
      // "No cards in settings" is off for now, for everyone (Matt, 10 Dec)
      stripSettings: false,
    };
  } catch (_err) {
    return DEFAULTS;
  }
};
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch (_err) {
    // private window: the switches just won't be remembered
  }
};

let settings: Settings = load();
let holding = false;

setupHomeTitle(() => !holding && !!settings.rules.homeTitle);

/* ---------- dark or light: follow Home Assistant ---------- */

type HaRoot = HTMLElement & { hass?: { themes?: { darkMode?: boolean } } };
const isDark = (): boolean => {
  const ha = document.querySelector("home-assistant") as HaRoot | null;
  const dark = ha?.hass?.themes?.darkMode;
  if (typeof dark === "boolean") return dark;
  return matchMedia("(prefers-color-scheme: dark)").matches;
};

/* ---------- applying the rules ---------- */

let varsEl: HTMLStyleElement | undefined;
const applyRules = () => {
  if (!varsEl) {
    varsEl = document.createElement("style");
    varsEl.id = "design-01";
    document.head.append(varsEl);
  }
  if (holding) {
    varsEl.textContent = "";
    return;
  }
  const vars: Record<string, string> = {};
  const dark = isDark();
  for (const rule of RULES) {
    if (!settings.rules[rule.key]) continue;
    Object.assign(vars, rule.vars, dark ? rule.dark : rule.light);
  }
  const lines = Object.entries(vars).map(([k, v]) => `${k}: ${v} !important;`);
  varsEl.textContent = `${lines.length ? `html:root { ${lines.join(" ")} }` : ""}\n${PAGE_CSS}`;
};

let fontLoaded = false;
const loadGeist = (doc: Document = document) => {
  if (doc === document && fontLoaded) return;
  if (doc === document) fontLoaded = true;
  const link = doc.createElement("link");
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap";
  doc.head.append(link);
};

/* ---------- styles inside Home Assistant's parts (the "Needs code" ones) ---------- */

const sheets = new Map<string, CSSStyleSheet>();
for (const [tag, css] of Object.entries(PATCHES)) {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  sheets.set(tag, sheet);
}

type LitClass = CustomElementConstructor & {
  elementStyles?: (CSSStyleSheet | { styleSheet?: CSSStyleSheet })[];
  prototype: { updated?: (changed: Map<string, unknown>) => void };
};

/* a tile with controls below the head: the lab gave this its own class;
 * here the plugin marks it */
const markTall = (el: HTMLElement) => {
  const tall =
    !!el.querySelector(':scope > [slot="features"]') &&
    !el.shadowRoot?.querySelector(".container.inline");
  if (el.hasAttribute("d01-tall") !== tall) el.toggleAttribute("d01-tall", tall);
};

/* Cards rule: a card that holds tiles keeps the card corner (36); any other
   card takes the tile shape, 24 when one row tall and 28 when taller */
const holdsTile = (el: Element): boolean => {
  const roots: (Element | ShadowRoot)[] = [el];
  while (roots.length) {
    const r = roots.pop()!;
    for (const c of r.querySelectorAll("*")) {
      if (c.localName === "hui-tile-card") return true;
      if (c.shadowRoot) roots.push(c.shadowRoot);
    }
    if (r instanceof Element && r.shadowRoot) roots.push(r.shadowRoot);
  }
  return false;
};
const markCardShape = (el: HTMLElement) => {
  const on = !holding && settings.rules.cards;
  let corner = "";
  if (on && !holdsTile(el)) {
    const h = el.getBoundingClientRect().height;
    if (!h) return;
    corner =
      h <= 64
        ? "var(--ha-tile-border-radius, 24px)"
        : "var(--ha-tile-border-radius-tall, 28px)";
  }
  if (el.style.getPropertyValue("--ha-card-border-radius") !== corner) {
    if (corner) el.style.setProperty("--ha-card-border-radius", corner);
    else el.style.removeProperty("--ha-card-border-radius");
  }
};

/* Design 01 colours: each tile's icon chip (tones.ts) */
type TileCard = HTMLElement & {
  _config?: { entity?: string };
  hass?: { states: Record<string, EntityState> };
};
const TONE_VARS = ["--d01-rgb", "--d01-soft", "--d01-ink", "--d01-bar"];
const markTone = (el: TileCard) => {
  const id = el._config?.entity;
  const { tone, vars } = id ? toneFor(id, el.hass?.states[id]) : { tone: "", vars: {} as Record<string, string> };
  if ((el.getAttribute("d01-tone") ?? "") !== tone) {
    if (tone) el.setAttribute("d01-tone", tone);
    else el.removeAttribute("d01-tone");
  }
  for (const name of TONE_VARS) {
    const v = (vars as Record<string, string>)[name] ?? "";
    if (el.style.getPropertyValue(name) !== v) {
      if (v) el.style.setProperty(name, v);
      else el.style.removeProperty(name);
    }
  }
};
/* a summary's icon in its own colour on the grey chip */
const markSummary = (el: HTMLElement) => {
  const card = el.shadowRoot?.querySelector("ha-card");
  if (!card) return;
  const colour = getComputedStyle(card).getPropertyValue("--tile-color").trim();
  const ink = colour ? summaryInk(colour, isDark()) : "";
  if (el.style.getPropertyValue("--d01-sum-ink") !== ink) {
    if (ink) el.style.setProperty("--d01-sum-ink", ink);
    else el.style.removeProperty("--d01-sum-ink");
  }
};

for (const [tag, sheet] of sheets) {
  customElements.whenDefined(tag).then(() => {
    const cls = customElements.get(tag) as LitClass | undefined;
    // parts made from now on get the styles from the start
    if (cls?.elementStyles && !cls.elementStyles.includes(sheet)) {
      cls.elementStyles.push(sheet);
    }
    if (tag === "hui-tile-card" && cls) {
      const updated = cls.prototype.updated;
      cls.prototype.updated = function (
        this: HTMLElement,
        changed: Map<string, unknown>,
      ) {
        updated?.call(this, changed);
        markTone(this as TileCard);
      };
    }
    if (tag === "ha-tile-container" && cls) {
      const updated = cls.prototype.updated;
      cls.prototype.updated = function (
        this: HTMLElement,
        changed: Map<string, unknown>,
      ) {
        updated?.call(this, changed);
        markTall(this);
      };
    }
  });
}

/* which switches are on, written on each patched part as d01="cards tiles…",
 * for rules that can only be CSS while their switch is on */
const onKeys = () =>
  holding
    ? ""
    : [
        ...RULES.filter((r) => settings.rules[r.key]).map((r) => r.key),
        ...STRIP.filter((st) => settings[st.key]).map((st) => st.key),
      ].join(" ");

/* Home Assistant's own neutral look for buttons that Design 01 doesn't colour:
 * the plugin swaps the part's variant while the switch is on, then puts the
 * original back */
const SWAPS: {
  rule: string;
  host: string;
  sel: string;
  attr: string;
  value: string;
}[] = [
  {
    rule: "calendar",
    host: "ha-full-calendar",
    sel: "ha-button.today",
    attr: "variant",
    value: "neutral",
  },
  {
    rule: "calendar",
    host: "ha-full-calendar",
    sel: 'ha-button[slot="fab"]',
    attr: "variant",
    value: "neutral",
  },
  {
    rule: "calendar",
    host: "ha-full-calendar",
    sel: "ha-button-toggle-group",
    attr: "variant",
    value: "neutral",
  },
  {
    rule: "calendar",
    host: "ha-full-calendar",
    sel: "ha-button-toggle-group",
    attr: "active-variant",
    value: "neutral",
  },
];
const swapAttrs = (el: HTMLElement) => {
  for (const swap of SWAPS) {
    if (swap.host !== el.localName || !el.shadowRoot) continue;
    const on = !holding && !!settings.rules[swap.rule];
    const keep = `data-d01-was-${swap.attr}`;
    for (const target of el.shadowRoot.querySelectorAll<HTMLElement>(
      swap.sel,
    )) {
      if (on) {
        if (!target.hasAttribute(keep)) {
          target.setAttribute(keep, target.getAttribute(swap.attr) ?? "");
        }
        if (target.getAttribute(swap.attr) !== swap.value) {
          target.setAttribute(swap.attr, swap.value);
        }
      } else if (target.hasAttribute(keep)) {
        const was = target.getAttribute(keep)!;
        if (was) target.setAttribute(swap.attr, was);
        else target.removeAttribute(swap.attr);
        target.removeAttribute(keep);
      }
    }
  }
};

/* parts that were already on the page */
const patchElement = (el: HTMLElement) => {
  const sheet = sheets.get(el.localName);
  const root = el.shadowRoot;
  if (sheet && root) {
    if (!root.adoptedStyleSheets.includes(sheet)) {
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
    }
    const keys = onKeys();
    if (el.getAttribute("d01") !== keys) el.setAttribute("d01", keys);
  }
  if (el.localName === "ha-tile-container") markTall(el);
  if (el.localName === "hui-tile-card") markTone(el as TileCard);
  else if (/^hui-.+-card$/.test(el.localName)) markCardShape(el);
  if (el.localName === "hui-home-summary-card") markSummary(el);
  profileSwitch(el);
  if (el.localName === "ha-card") markLastRow(el);
  swapAttrs(el);
  refreshHomeTitle(el);
};

/* ---------- walking the whole page, through shadow roots ---------- */

let panelHost: HTMLElement | undefined;

const allElements = (): HTMLElement[] => {
  const out: HTMLElement[] = [];
  const walk = (root: Document | ShadowRoot) => {
    for (const el of root.querySelectorAll<HTMLElement>("*")) {
      if (el === panelHost) continue;
      out.push(el);
      if (el.shadowRoot) walk(el.shadowRoot);
    }
  };
  walk(document);
  return out;
};

const patchAll = () => {
  for (const el of allElements()) patchElement(el);
};

/* ---------- removing cards inside popups and settings ---------- */

const POPUP_TAGS = new Set([
  "ha-dialog",
  "ha-adaptive-dialog",
  "ha-bottom-sheet",
  "ha-snap-bottom-sheet",
  "ha-more-info-dialog",
  "wa-dialog",
  "wa-drawer",
  "dialog",
]);
const stripped = new Set<HTMLElement>();

// Form fields and other controls that share the card colour but aren't cards
const NOT_CARD_HOSTS =
  /input|textfield|textarea|select|picker|combo|search|button|chip|menu|tooltip|dropdown|popup|popover|list-item/;

let cardBg = "";
const readCardBg = () => {
  const probe = document.createElement("div");
  probe.style.background = "var(--card-background-color)";
  document.body.append(probe);
  cardBg = getComputedStyle(probe).backgroundColor;
  probe.remove();
};

/** ha-card, or anything drawn like one: card colour + border or shadow. */
const looksLikeCard = (el: HTMLElement, host: string): boolean => {
  if (el.localName === "ha-card") return true;
  if (NOT_CARD_HOSTS.test(host) || NOT_CARD_HOSTS.test(el.localName)) {
    return false;
  }
  if (POPUP_TAGS.has(el.localName)) return false;
  const cs = getComputedStyle(el);
  // a bar stuck to the edge (dialog buttons) needs its fill to cover what
  // scrolls behind it: not a card
  if (cs.position === "sticky" || cs.position === "fixed") return false;
  const allSides = ["Top", "Right", "Bottom", "Left"].every(
    (side) =>
      parseFloat(cs.getPropertyValue(`border-${side.toLowerCase()}-width`)) >
        0 &&
      cs.getPropertyValue(`border-${side.toLowerCase()}-style`) !== "none",
  );
  const shadow = cs.boxShadow && cs.boxShadow !== "none";
  const filled =
    cs.backgroundColor === cardBg &&
    (parseFloat(cs.borderTopWidth) > 0 || shadow);
  // an outline round a group of content, with no fill of its own
  const outlineOnly =
    allSides && cs.backgroundColor === "rgba(0, 0, 0, 0)" && !shadow;
  if (!filled && !outlineOnly) return false;
  const box = el.getBoundingClientRect();
  return box.width >= 120 && box.height >= 40;
};

const unstripAll = () => {
  for (const card of stripped) {
    card.style.removeProperty("background");
    card.style.removeProperty("border-color");
    card.style.removeProperty("box-shadow");
  }
  stripped.clear();
};

const stripCards = () => {
  if (holding) return;
  if (!settings.stripPopups && !settings.stripSettings) return;
  readCardBg();

  // Walk the tree keeping track of where we are (popup / settings) and the
  // chain of components, so every card gets a readable place name.
  const visit = (
    el: Element,
    inPopup: boolean,
    inSettings: boolean,
    hosts: string[],
  ) => {
    if (el === panelHost) return;
    const popup = inPopup || POPUP_TAGS.has(el.localName);
    const config = inSettings || el.localName === "ha-panel-config";
    // a popup's own surface (inside the dialog / sheet component itself)
    // is the popup, not a card nested in it
    const insidePopupItself = POPUP_TAGS.has(hosts[hosts.length - 1] ?? "");
    // dashboard cards shown in a popup (card picker, previews, more-info
    // embeds) are real cards, not nested ones
    const insideDashboardCard = hosts.some(
      (h) => /^hui-.+-card$/.test(h) || h === "hui-card-preview",
    );
    // menus and dropdowns float above the popup; their surface is not a card
    const insideMenu = hosts.some((h) => NOT_CARD_HOSTS.test(h));
    const wanted =
      !insidePopupItself &&
      !insideDashboardCard &&
      !insideMenu &&
      ((popup && settings.stripPopups) ||
        (!popup && config && settings.stripSettings));
    if (
      wanted &&
      el instanceof HTMLElement &&
      !stripped.has(el) &&
      looksLikeCard(el, hosts[hosts.length - 1] ?? "")
    ) {
      el.style.setProperty("background", "transparent", "important");
      el.style.setProperty("border-color", "transparent", "important");
      el.style.setProperty("box-shadow", "none", "important");
      stripped.add(el);
    }
    for (const child of el.children) visit(child, popup, config, hosts);
    if (el.shadowRoot) {
      const inner = [...hosts, el.localName];
      for (const child of el.shadowRoot.children) {
        visit(child, popup, config, inner);
      }
    }
  };
  visit(document.documentElement, false, false, []);
};

/* ---------- hold to see the original ---------- */

const holdOriginal = (on: boolean) => {
  if (holding === on) return;
  holding = on;
  applyRules();
  patchAll();
  if (on) unstripAll();
  else stripCards();
  update();
};

/* ---------- show what changes ---------- */

const LOOK_PROPS = [
  "borderTopLeftRadius",
  "paddingTop",
  "paddingLeft",
  "rowGap",
  "columnGap",
  "boxShadow",
  "backgroundColor",
  "fontFamily",
  "borderTopWidth",
  "minHeight",
  "width",
] as const;
const lookOf = (el: HTMLElement) => {
  const cs = getComputedStyle(el);
  return LOOK_PROPS.map((p) => cs[p]).join("|");
};
const snapshot = () => {
  const m = new Map<HTMLElement, string>();
  for (const el of allElements()) {
    const r = el.getBoundingClientRect();
    if (r.width && r.height) m.set(el, lookOf(el));
  }
  return m;
};
const composedParent = (el: Element): HTMLElement | null => {
  if (el.parentElement) return el.parentElement;
  const root = el.parentNode;
  return root instanceof ShadowRoot ? (root.host as HTMLElement) : null;
};
const finishTransitions = () => {
  for (const anim of document.getAnimations()) {
    if (anim instanceof CSSTransition) anim.finish();
  }
};
/* a frame, or a moment when frames are paused (a hidden tab) */
const nextFrame = () =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, 60);
    requestAnimationFrame(() => {
      clearTimeout(timer);
      resolve();
    });
  });

let lastChanged: number | undefined;
let flashLayer: HTMLElement | undefined;
const drawFlash = (els: HTMLElement[]) => {
  flashLayer?.remove();
  const layer = document.createElement("div");
  // a popover sits in the top layer, so it shows over open dialogs too
  layer.setAttribute("popover", "manual");
  layer.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;margin:0;padding:0;" +
    "border:0;background:transparent;overflow:visible;pointer-events:none;";
  const style = document.createElement("style");
  style.textContent =
    "@keyframes d01-flash{0%,45%{opacity:1}100%{opacity:0}}" +
    "div>i{position:absolute;box-sizing:border-box;border:2px solid #03a9f4;" +
    "box-shadow:0 0 0 4px rgba(3,169,244,.25);animation:d01-flash 1.8s ease-out forwards}";
  layer.append(style);
  for (const el of els.slice(0, 250)) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    const box = document.createElement("i");
    box.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(el).borderTopLeftRadius}`;
    layer.append(box);
  }
  document.body.append(layer);
  try {
    layer.showPopover();
  } catch (_err) {
    // no popover support: it still shows, just under dialogs
  }
  flashLayer = layer;
  setTimeout(() => {
    if (flashLayer === layer) {
      layer.remove();
      flashLayer = undefined;
    }
  }, 1900);
};

const withFlash = async (apply: () => void) => {
  if (settings.mode !== "all" || !settings.flash) {
    apply();
    return;
  }
  const before = snapshot();
  apply();
  await nextFrame();
  finishTransitions();
  await nextFrame();
  finishTransitions();
  const changed = new Set<HTMLElement>();
  for (const [el, look] of before) {
    if (el.isConnected && lookOf(el) !== look) changed.add(el);
  }
  const outermost = [...changed].filter((el) => {
    for (let p = composedParent(el); p; p = composedParent(p)) {
      if (changed.has(p)) return false;
    }
    return true;
  });
  lastChanged = outermost.length;
  drawFlash(outermost);
  update();
};

/* ---------- the front-end list ---------- */

const frontEndList = () => {
  const block = (key: string, name: string, extra: string) => {
    const note = NOTES[key];
    const lines = [`### ${name}`, extra];
    if (note) lines.push(...note.was.map(([w, a, b]) => `- ${w}: ${a} → ${b}`));
    if (note?.code) lines.push(...note.code.map((p) => `- Code: [${p}](${codeLink(p)})`));
    const rule = RULE_BY_KEY[key];
    if (rule) {
      lines.push(
        `- Settings: ${Object.entries({ ...rule.vars, ...rule.dark })
          .map(([k, v]) => `\`${k}: ${v}\``)
          .join(", ")}`,
      );
    }
    return [...lines, ""].join("\n");
  };
  return [
    `# Design 01 ${VERSION}: front-end list`,
    "",
    "## Needs code",
    "",
    ...RULES.filter((r) => !INFO[r.key].works).map((r) =>
      block(r.key, r.name, INFO[r.key].todo ?? ""),
    ),
    ...STRIP.map((st) => block(st.key, st.name, st.todo)),
    "## Works now (a theme can do it today)",
    "",
    ...RULES.filter((r) => INFO[r.key].works).map((r) =>
      block(r.key, r.name, INFO[r.key].todo ?? ""),
    ),
  ].join("\n");
};

/* ---------- changing switches ---------- */

const set = (patch: Partial<Settings>) => {
  const before = settings;
  settings = { ...settings, ...patch };
  save();
  if (RULES.some((r) => r.font && settings.rules[r.key])) loadGeist();
  applyRules();
  if (
    before.stripPopups !== settings.stripPopups ||
    before.stripSettings !== settings.stripSettings
  ) {
    unstripAll();
    stripCards();
  }
  patchAll();
  update();
};

const setRule = (key: string, on: boolean) =>
  withFlash(() => set({ rules: { ...settings.rules, [key]: on } }));

const allRules = (on: boolean) =>
  withFlash(() =>
    set({
      rules: Object.fromEntries(RULES.map((r) => [r.key, on])),
      stripPopups: on,
    }),
  );

let copied: string | undefined;
const copyText = async (what: string, text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    copied = what;
    update();
    setTimeout(() => {
      copied = undefined;
      update();
    }, 1600);
  } catch (_err) {
    // clipboard blocked: nothing else to do
  }
};

/* ---------- the panel ---------- */

const ICON = {
  // mdi tune
  tune: "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z",
  // mdi close
  close:
    "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  // mdi open-in-new
  popOut:
    "M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z",
};
const svg = (path: string) =>
  html`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d=${path}></path>
  </svg>`;

const openNotes = new Set<string>();
const toggleNote = (key: string) => {
  if (openNotes.has(key)) openNotes.delete(key);
  else openNotes.add(key);
  update();
};
const RULE_BY_KEY = Object.fromEntries(RULES.map((r) => [r.key, r]));

const switchInput = (
  checked: boolean,
  onChange: (v: boolean) => void,
  label: string,
  indeterminate = false,
) =>
  html`<input
    class="switch"
    type="checkbox"
    role="switch"
    aria-label=${label}
    .checked=${checked}
    .indeterminate=${indeterminate}
    @change=${(ev: Event) => onChange((ev.target as HTMLInputElement).checked)}
  />`;

/* Figma Row, Kind=Setting: switch, then name and one line under it */
const settingRow = (opts: {
  key: string;
  name: string;
  sub: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  works?: boolean;
  values?: string;
  todo?: string;
}) => {
  const open = openNotes.has(opts.key);
  const rule = RULE_BY_KEY[opts.key];
  const note = NOTES[opts.key];
  return html`
    <div class="row">
      <label class="row-main">
        ${switchInput(opts.checked, opts.onChange, opts.name)}
        <span class="words">
          <span class="name">${opts.name}</span>
          <span class="sub">${opts.sub}</span>
        </span>
      </label>
      ${
        opts.works === undefined
          ? nothing
          : html`<button
              class="pill ${opts.works ? "" : "code"}"
              aria-expanded=${open}
              @click=${() => toggleNote(opts.key)}
            >
              ${opts.works ? "Works now" : "Needs code"}
            </button>`
      }
      ${
        open
          ? html`<div class="note">
              <p class="how">
                ${
                  opts.works
                    ? "Works now: it only uses settings Home Assistant already has, so a theme could do this today."
                    : "Needs code: Home Assistant has no setting for this yet. The plugin adds it while it runs; front-end builds it into the files below."
                }
              </p>
              ${
                note
                  ? html`<dl class="was">
                      ${note.was.map(
                        ([what, was, now]) =>
                          html`<dt>${what}</dt>
                            <dd>${was} <span class="arrow">→</span> ${now}</dd>`,
                      )}
                    </dl>`
                  : nothing
              }
              ${opts.todo ? html`<p>${opts.todo}</p>` : nothing}
              ${
                note?.code && !opts.works
                  ? html`<p class="code-head">Code to change</p>
                      <ul class="code">
                        ${note.code.map(
                          (path) =>
                            html`<li>
                              <a href=${codeLink(path)} target="_blank" rel="noopener"
                                >${path.split("/").pop()}</a
                              >
                            </li>`,
                        )}
                      </ul>`
                  : nothing
              }
              ${
                settings.mode === "all" && settings.showNames && rule
                  ? html`<p class="code-head">Settings</p>
                      <ul class="names">
                      ${Object.entries({ ...rule.vars, ...rule.dark }).map(
                        ([k, v]) => html`<li><code>${k}</code> ${v}</li>`,
                      )}
                    </ul>`
                  : nothing
              }
            </div>`
          : nothing
      }
    </div>
  `;
};

const groupTemplate = (g: { key: GroupKey; name: string }) => {
  const s = settings;
  const rules = RULES.filter((r) => INFO[r.key]?.group === g.key);
  const strips = g.key === "lists" ? STRIP : [];
  const states = [
    ...rules.map((r) => !!s.rules[r.key]),
    ...strips.map((st) => s[st.key]),
  ];
  const onCount = states.filter(Boolean).length;
  const setGroup = (on: boolean) => {
    const patch: Partial<Settings> = {
      rules: {
        ...s.rules,
        ...Object.fromEntries(rules.map((r) => [r.key, on])),
      },
    };
    for (const st of strips) patch[st.key] = on;
    withFlash(() => set(patch));
  };
  return html`
    <section class="group">
      <label class="group-head">
        ${switchInput(
          onCount === states.length,
          setGroup,
          `All of ${g.name}`,
          onCount > 0 && onCount < states.length,
        )}
        <span class="label">${g.name}</span>
        <span class="count">${onCount} of ${states.length}</span>
      </label>
      ${rules.map((r) =>
        settingRow({
          key: r.key,
          name: r.name,
          sub: INFO[r.key].changes,
          checked: !!s.rules[r.key],
          onChange: (v) => setRule(r.key, v),
          works: INFO[r.key].works,
          values: r.rule,
          todo: INFO[r.key].todo,
        }),
      )}
      ${strips.map((st) =>
        settingRow({
          key: st.key,
          name: st.name,
          sub: st.changes,
          checked: s[st.key],
          onChange: (v) => withFlash(() => set({ [st.key]: v })),
          works: false,
          todo: st.todo,
        }),
      )}
    </section>
  `;
};

const extrasTemplate = () => {
  const s = settings;
  return html`
    <button
      class="btn bright hold"
      @pointerdown=${(ev: PointerEvent) => {
        (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
        holdOriginal(true);
      }}
      @pointerup=${() => holdOriginal(false)}
      @pointercancel=${() => holdOriginal(false)}
      @keydown=${(ev: KeyboardEvent) => {
        if (ev.key === " " || ev.key === "Enter") holdOriginal(true);
      }}
      @keyup=${() => holdOriginal(false)}
    >
      ${holding ? "Showing the original" : "Hold to see the original"}
    </button>
    <div class="list">
      ${settingRow({
        key: "flash",
        name: "Show what changes",
        sub:
          lastChanged === undefined
            ? "Outlines what a switch changed, for a moment"
            : `The last switch changed ${lastChanged} ${lastChanged === 1 ? "thing" : "things"} on this screen`,
        checked: s.flash,
        onChange: (v) => set({ flash: v }),
      })}
      ${settingRow({
        key: "showNames",
        name: "For front-end",
        sub: "Shows the setting names in each switch's note",
        checked: s.showNames,
        onChange: (v) => set({ showNames: v }),
      })}
    </div>
    ${
      s.showNames
        ? html`<button
            class="btn"
            @click=${() => copyText("list", frontEndList())}
          >
            ${copied === "list" ? "Copied" : "Copy the front-end list"}
          </button>`
        : nothing
    }
  `;
};

let popup: Window | null = null;

const panelTemplate = (inWindow: boolean): TemplateResult => {
  const s = settings;
  const dark = isDark() ? "dark" : "light";
  if (!s.showButton && !inWindow) return html``;
  if (!s.open && !inWindow) {
    return html`<div class="d01 ${dark}">
      <button class="launcher" @click=${() => set({ open: true })}>
        <span class="icon-btn small faint">${svg(ICON.tune)}</span>
        Design 01
      </button>
    </div>`;
  }
  const total = RULES.length + STRIP.length;
  const on =
    RULES.filter((r) => s.rules[r.key]).length +
    STRIP.filter((st) => s[st.key]).length;
  return html`
    <div class="d01 ${dark} ${inWindow ? "window" : ""}">
      <div class="popup">
        <div class="head-row">
          <span class="icon-btn faint">${svg(ICON.tune)}</span>
          <span class="words">
            <span class="name">Design 01</span>
            <span class="subtitle">${on} of ${total} on</span>
          </span>
          ${
            inWindow
              ? nothing
              : html`<button
                    class="icon-btn small plain"
                    title="Open in its own window, so it still works while a popup is open"
                    @click=${popOut}
                  >
                    ${svg(ICON.popOut)}
                  </button>
                  <button
                    class="icon-btn small plain"
                    title="Hide"
                    @click=${() => set({ open: false })}
                  >
                    ${svg(ICON.close)}
                  </button>`
          }
        </div>

        <div class="tabs" role="tablist">
          ${(["basics", "all"] as const).map(
            (m) =>
              html`<button
                role="tab"
                aria-selected=${s.mode === m}
                @click=${() => set({ mode: m })}
              >
                ${m === "basics" ? "Basics" : "All"}
              </button>`,
          )}
        </div>

        ${s.mode === "all" ? extrasTemplate() : nothing}

        <div class="btn-row">
          <button class="btn" @click=${() => allRules(true)}>All on</button>
          <button class="btn" @click=${() => allRules(false)}>All off</button>
        </div>

        ${GROUPS.map((g) => groupTemplate(g))}

        <div class="list">
          ${settingRow({
            key: "showButton",
            name: "Show the Design 01 button",
            sub: "Turn it back on in your profile, under Browser settings",
            checked: s.showButton,
            onChange: (v) => set({ showButton: v, open: v ? s.open : false }),
          })}
        </div>

        <p class="foot">Design 01 ${VERSION}</p>
      </div>
    </div>
  `;
};

/* Figma: Popup 6:149, Row 5:121 (Setting), Switch 5:93, Tabs, Pill, Button */
const PANEL_CSS = `
  :host { all: initial; }
  .d01 {
    --primary: #03a9f4;
    --font: Geist, system-ui, -apple-system, "Segoe UI", sans-serif;
    font-family: var(--font);
    color: var(--text);
    -webkit-font-smoothing: antialiased;
  }
  .d01.dark {
    color-scheme: dark;
    --card: #222222; --tile: #2b2b2b; --bright: #f1f1f1; --on-bright: #090909;
    --text: #d9d9d9; --title: #d9d9d9; --muted: #969696;
    --line: rgba(255,255,255,.14); --hover: rgba(255,255,255,.08);
    --d01-icon: #2b2b2b; --lift: rgba(0,0,0,.5);
  }
  .d01.light {
    color-scheme: light;
    --card: #fbf9f6; --tile: #f3efea; --bright: #26221e; --on-bright: #fbf9f6;
    --text: #26221e; --title: #55504a; --muted: #6a625a;
    --line: rgba(38,34,30,.12); --hover: rgba(38,34,30,.06);
    --d01-icon: #f3efea; --lift: rgba(38,34,30,.16);
  }
  * { box-sizing: border-box; }
  button { font: inherit; color: inherit; }
  p { margin: 0; }

  /* Popup: 440 wide, padding 20, gap 16, corner 36, card fill, hairline */
  .popup {
    position: fixed; right: 16px; bottom: 16px; z-index: 2147483647;
    width: 440px; max-height: calc(100vh - 32px); overflow: auto;
    display: flex; flex-direction: column; gap: 16px;
    padding: 20px; border-radius: 36px;
    background: var(--card); border: .4px solid var(--line);
    box-shadow: 0 12px 40px var(--lift);
    overscroll-behavior: contain;
  }
  .window .popup {
    position: static; width: auto; max-height: none; min-height: 100vh;
    border: 0; border-radius: 0; box-shadow: none;
  }
  @media (max-width: 600px) {
    .d01:not(.window) .popup {
      left: 0; right: 0; bottom: 0; width: auto; max-height: 75vh;
      border-radius: 36px 36px 0 0; padding-bottom: 32px;
    }
  }

  /* Head row 40: icon button 40, title 14/20 600, subtitle 16/20; close 32 */
  .head-row { display: flex; align-items: center; gap: 12px; min-height: 40px; }
  .head-row .words { flex: 1; }
  .words { display: flex; flex-direction: column; min-width: 0; }
  .name {
    font: 600 14px/20px var(--font); color: var(--title);
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .subtitle { font: 400 16px/20px var(--font); color: var(--muted); }
  .sub { font: 400 12px/1.4 var(--font); color: var(--muted); }
  .icon-btn {
    flex: none; display: grid; place-items: center; padding: 0; border: 0;
    width: 40px; height: 40px; border-radius: 16px;
    background: var(--d01-icon); color: var(--text);
  }
  .icon-btn.faint { background: color-mix(in srgb, var(--text) 9%, transparent); }
  .icon-btn.small { width: 32px; height: 32px; border-radius: 12px; }
  .icon-btn.plain { background: none; color: var(--muted); cursor: pointer; }
  .icon-btn.plain:hover { background: var(--hover); color: var(--text); }
  .icon-btn svg { width: 24px; height: 24px; fill: currentColor; }
  .icon-btn.small svg { width: 20px; height: 20px; }

  /* Tabs: 40 pill, padding 4, gap 4; tab 12 corner, padding 0 12 */
  .tabs {
    align-self: flex-start; display: flex; gap: 4px; padding: 4px; height: 40px;
    border-radius: 16px; background: var(--tile); border: .4px solid var(--line);
  }
  .tabs button {
    border: 0; background: none; padding: 0 12px; border-radius: 12px;
    font: 600 14px/20px var(--font); color: var(--muted); cursor: pointer;
  }
  .tabs button[aria-selected="true"] { background: var(--card); color: var(--text); }

  /* Button: 44, corner 16, padding 0 16, Geist 600 14/20 */
  .btn {
    height: 44px; padding: 0 16px; border-radius: 16px; cursor: pointer;
    font: 600 14px/20px var(--font); color: var(--text);
    background: var(--tile); border: .4px solid var(--line);
  }
  .btn:hover { background: color-mix(in srgb, var(--tile) 100%, var(--text) 6%); }
  .btn.bright { background: var(--bright); color: var(--on-bright); border-color: transparent; }
  .btn.hold { user-select: none; touch-action: none; }
  .btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  /* Section label: 18 / 1.2, 400, −0.01em; switch on the left */
  .group { display: flex; flex-direction: column; }
  .group-head {
    display: flex; align-items: center; gap: 12px; padding: 16px 12px 4px; cursor: pointer;
  }
  .label { flex: 1; font: 400 18px/1.2 var(--font); letter-spacing: -0.01em; color: var(--text); }
  .count { font: 400 12px/1.4 var(--font); color: var(--muted); }

  /* Row, Setting: min 56, padding 8 12, gap 12, corner 24; switch, then words */
  .list { display: flex; flex-direction: column; }
  .row {
    display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px;
    min-height: 56px; padding: 8px 12px; border-radius: 24px;
  }
  .row:hover { background: var(--hover); }
  .row-main { display: flex; align-items: center; gap: 12px; min-width: 0; cursor: pointer; }

  /* Pill: 24, corner 12, padding 0 12, Geist 600 12/16, tile fill + hairline */
  .pill {
    height: 24px; padding: 0 12px; border-radius: 12px; cursor: pointer; white-space: nowrap;
    font: 600 12px/16px var(--font); color: var(--muted);
    background: var(--tile); border: .4px solid var(--line);
  }
  .pill.code { background: var(--bright); color: var(--on-bright); border-color: transparent; }
  .note {
    grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px;
    padding: 8px 0 4px 52px; font: 400 12px/1.4 var(--font); color: var(--muted);
  }
  .note .how { color: var(--text); }
  .was {
    display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 4px 0;
  }
  .was dt { color: var(--muted); }
  .was dd { margin: 0; color: var(--text); }
  .was .arrow { color: var(--muted); }
  .code-head { margin-top: 4px; font-weight: 600; color: var(--text); }
  .code { margin: 0; padding: 0; list-style: none; }
  .code a { color: var(--primary); text-decoration: none; }
  .code a:hover { text-decoration: underline; }
  .names { margin: 4px 0 0; padding: 0; list-style: none; }
  .names code { font: 11px/1.5 ui-monospace, Menlo, monospace; color: var(--text); }

  /* Switch 40 × 24, corner 12, hairline; knob 20, D-shaped, 2 from the side */
  .switch {
    appearance: none; flex: none; margin: 0; padding: 0; width: 40px; height: 24px;
    border-radius: 12px; background: var(--line); border: .4px solid var(--line);
    position: relative; cursor: pointer; transition: background .18s ease;
  }
  .switch::after {
    content: ""; position: absolute; top: 50%; left: 2px; width: 20px; height: 20px;
    border-radius: 10px 3px 3px 10px; background: var(--text); transform: translateY(-50%);
    transition: left .18s ease, border-radius .18s ease, background .18s ease;
  }
  .switch:checked { background: var(--primary); }
  .switch:checked::after { left: calc(100% - 22px); border-radius: 3px 10px 10px 3px; background: #fff; }
  .switch:indeterminate { background: color-mix(in srgb, var(--primary) 45%, var(--line)); }
  .switch:focus-visible, .btn:focus-visible, .pill:focus-visible, .tabs button:focus-visible,
  .icon-btn:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }

  .foot { padding: 4px 12px 0; font: 400 12px/1.4 var(--font); color: var(--muted); }

  /* Closed: one button bottom right */
  /* bottom centre, so it never covers a page's own corner button (Add event, Create) */
  .launcher {
    position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 2147483647;
    display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 16px 0 4px;
    border-radius: 16px; cursor: pointer; font: 600 14px/20px var(--font); color: var(--text);
    background: var(--card); border: .4px solid var(--line); box-shadow: 0 8px 28px var(--lift);
  }
`;

let mount: HTMLElement | undefined;

function update() {
  const inWindow = !!popup && !popup.closed;
  if (mount) render(inWindow ? nothing : panelTemplate(false), mount);
  if (inWindow && popup) {
    render(panelTemplate(true), popup.document.body);
  }
}

function popOut() {
  popup = window.open("", "design-01", "width=460,height=820");
  if (!popup) return;
  const doc = popup.document;
  doc.title = "Design 01";
  const style = doc.createElement("style");
  style.textContent = `${PANEL_CSS.replace(":host { all: initial; }", "body { margin: 0; }")}`;
  doc.head.replaceChildren(style);
  loadGeist(doc);
  doc.body.replaceChildren();
  const watch = setInterval(() => {
    if (!popup || popup.closed) {
      clearInterval(watch);
      popup = null;
      update();
    }
  }, 500);
  update();
}

/* a card made of setting rows (settings, profile): mark the rows so the card
 * keeps its 12 padding round them and the last row keeps 12 under it */
const ROW_TAG = /-row$|^ha-list-item|^ha-row-item|^ha-md-list-item|^ha-settings-row$/;
/* an automation editor row fills its own card (Automation rows rule): it
 * isn't a row in a settings card, so it gets no inset round it */
const NOT_SETTING_ROW = /^ha-automation-row$/;
const toggleAttr = (el: HTMLElement, name: string, on: boolean) => {
  if (el.hasAttribute(name) !== on) el.toggleAttribute(name, on);
};
/* in a card of rows everything starts 28 in, like the card's title (card
 * padding 12 + 16): the intro text's own padding lives in the page's styles,
 * so the plugin sets it on the element while Rows is on */
const ALIGN = "calc(var(--ha-space-3, 12px) + var(--ha-space-4, 16px))";
const markLastRow = (card: HTMLElement) => {
  const children = [...card.children] as HTMLElement[];
  const last = children[children.length - 1];
  const hasRows = children.some(
    (c) => ROW_TAG.test(c.localName) && !NOT_SETTING_ROW.test(c.localName),
  );
  const on = hasRows && !holding && !!settings.rules.rows;
  for (const child of children) {
    const row = ROW_TAG.test(child.localName) && !NOT_SETTING_ROW.test(child.localName);
    toggleAttr(child, "d01-row", row);
    toggleAttr(child, "d01-last-row", row && child === last);
    if (child.classList.contains("card-content")) {
      const want = on ? ALIGN : "";
      if (child.style.paddingInline !== want) child.style.paddingInline = want;
    }
  }
};

/* ---------- a switch on the profile page (Browser settings) ---------- */

type SwitchRow = HTMLElement & { checked?: boolean };
const profileSwitch = (el: HTMLElement) => {
  if (el.localName !== "ha-profile-section-browser" || !el.shadowRoot) return;
  const card = el.shadowRoot.querySelector("ha-card");
  if (!card) return;
  let row = card.querySelector<SwitchRow>("#design-01-button");
  if (!row) {
    if (!customElements.get("ha-list-item-switch")) return;
    row = document.createElement("ha-list-item-switch") as SwitchRow;
    row.id = "design-01-button";
    const head = document.createElement("span");
    head.slot = "headline";
    head.textContent = "Design 01 button";
    const sub = document.createElement("span");
    sub.slot = "supporting-text";
    sub.textContent = "Shows the Design 01 button at the bottom of the page.";
    row.append(head, sub);
    row.addEventListener("change", (ev) => {
      const on = !!(ev.target as SwitchRow).checked;
      if (on !== settings.showButton) set({ showButton: on, open: on ? settings.open : false });
    });
    card.append(row);
  }
  if (row.checked !== settings.showButton) row.checked = settings.showButton;
};

/* add the row as soon as the page draws, not on the next 1.5 s tick, so
   it never pops in late */
customElements.whenDefined("ha-profile-section-browser").then(() => {
  type Proto = { updated?: (c: Map<string, unknown>) => void; __d01?: boolean };
  const proto = customElements.get("ha-profile-section-browser")?.prototype as Proto | undefined;
  if (!proto || proto.__d01) return;
  proto.__d01 = true;
  const updated = proto.updated;
  proto.updated = function (this: HTMLElement, changed: Map<string, unknown>) {
    updated?.call(this, changed);
    profileSwitch(this);
  };
});

/* ---------- start ---------- */

let lastDark: boolean | undefined;
const tick = () => {
  patchAll();
  stripCards();
  // follow Home Assistant's light / dark mode
  const dark = isDark();
  if (dark !== lastDark) {
    lastDark = dark;
    applyRules();
    update();
  }
};

const start = () => {
  panelHost = document.createElement("design-01");
  const root = panelHost.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = PANEL_CSS;
  mount = document.createElement("div");
  root.append(style, mount);
  document.body.append(panelHost);

  loadGeist();
  applyRules();
  patchAll();
  update();

  setInterval(tick, 1500);
  window.addEventListener("location-changed", () => setTimeout(tick, 300));
};

/* Home Assistant tells browsers to keep HACS files for 31 days, so after an
 * update a tester's browser could keep running the old Design 01. Once it
 * has started, fetch our own file again past the browser's copy: the next
 * page reload then runs the newest release, with nothing to change by hand. */
const refreshOwnCopy = () => {
  const urls = new Set(
    performance
      .getEntriesByType("resource")
      .map((e) => e.name)
      .filter((n) => /\/design-01\.js(\?|$)/.test(n)),
  );
  for (const url of urls) fetch(url, { cache: "reload" }).catch(() => {});
};

if (!window.__design01) {
  window.__design01 = VERSION;
  setTimeout(refreshOwnCopy, 10000);
  // eslint-disable-next-line no-console
  console.info(
    `%c Design 01 ${VERSION} `,
    "background:#03a9f4;color:#fff;border-radius:4px",
  );
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
}
