// Writes the was → now list into README.md from src/notes.ts and src/rules.ts,
// so the README always matches what the plugin shows. Run: node scripts/readme-list.mjs
import fs from "node:fs";
import ts from "typescript";

const load = async (file) => {
  const js = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
};
const { NOTES } = await load("src/notes.ts");
const { RULES, INFO, GROUPS, STRIP } = await load("src/rules.ts");

const esc = (t) => String(t).replace(/\|/g, "\\|");
let md = "## What changes (was → now)\n\nWas = Home Assistant today. Now = with the switch on. Spacing uses Home Assistant's own `--ha-space-*` steps (4, 8, 12, 16, 20, 24…).\n";
for (const g of GROUPS) {
  md += `\n### ${g.name}\n`;
  for (const r of RULES.filter((x) => INFO[x.key]?.group === g.key)) {
    const note = NOTES[r.key];
    if (!note) continue;
    md += `\n**${r.name}** (${INFO[r.key].works ? "Works now" : "Needs code"})\n\n| | Was | Now |\n|---|---|---|\n`;
    for (const [what, was, now] of note.was) md += `| ${esc(what)} | ${esc(was)} | ${esc(now)} |\n`;
  }
}
md += "\n### Cards inside popups and settings\n\n| | Was | Now |\n|---|---|---|\n";
for (const st of STRIP) for (const [what, was, now] of NOTES[st.key]?.was ?? []) md += `| ${esc(what)} | ${esc(was)} | ${esc(now)} |\n`;

md += `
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
`;

const START = "<!-- was-now:start -->";
const END = "<!-- was-now:end -->";
let readme = fs.readFileSync("README.md", "utf8");
const block = `${START}\n${md}${END}`;
readme = readme.includes(START)
  ? readme.replace(new RegExp(`${START}[\\s\\S]*${END}`), block)
  : readme.replace("## Install", `${block}\n\n## Install`);
fs.writeFileSync("README.md", readme);
console.log("README list written");
