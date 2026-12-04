import assert from "node:assert/strict";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const skill = `${repo}skills/discovery/`;
const text = readFileSync(`${skill}SKILL.md`, "utf8");
const doc = readFileSync(`${repo}docs/proses/tahap-depan.md`, "utf8");

/** The rule numbers this skill owns (ticket 261202130902): DEV-1 to 6 and 15 to 18. */
const owned = [1, 2, 3, 4, 5, 6, 15, 16, 17, 18];

/** Rule numbers the skill mentions, expanding "DEV-1 sampai DEV-6" style ranges is not needed: only explicit DEV-n are counted. */
const mentioned = [...new Set([...text.matchAll(/DEV-(\d+)/g)].map(([, n]) => Number(n)))];

test("the skill names itself discovery and says when to use it", () => {
  assert.ok(/^---\nname: discovery\ndescription: (.+)\n---\n/.test(text), "SKILL.md must start with front matter holding name: discovery and a description");
});

test("every rule number the skill refers to exists as a heading in tahap-depan.md", () => {
  assert.ok(mentioned.length > 0);
  for (const n of mentioned) assert.ok(new RegExp(`^### DEV-${n}\\. `, "m").test(doc), `DEV-${n} is not a rule heading of docs/proses/tahap-depan.md`);
});

test("the skill refers to every rule it owns", () => {
  for (const n of owned) assert.ok(mentioned.includes(n), `SKILL.md does not mention DEV-${n}`);
});

test("docs link leads to this repository's docs, and every link leads to a file", () => {
  assert.equal(realpathSync(`${skill}docs`), realpathSync(`${repo}docs`));
  const targets = [...text.matchAll(/\]\(([^)#]+)\)/g)].map(([, t]) => t ?? "");
  assert.ok(targets.includes("docs/proses/tahap-depan.md"));
  assert.ok(targets.includes("../../agents/modeler.md"), "SKILL.md must link to the modeler agent");
  assert.ok(existsSync(`${repo}agents/modeler.md`), "agents/modeler.md must exist at the repo root");
  for (const target of targets) {
    assert.ok(existsSync(`${skill}${target}`), `SKILL.md links to ${target}, which does not exist`);
  }
});

test("no skill, agent or practice document names a draft API contract as a front-stage product", () => {
  const files = ["skills/discovery/SKILL.md", "skills/skeleto/SKILL.md", "agents/modeler.md", "docs/README.md", "docs/proses/tahap-depan.md", "docs/proses/pengembangan.md", "docs/konsep/controller.md"];
  for (const file of files) {
    const text = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(text, /draf kontrak API|prototipe, kontrak API/i, file);
  }
});

test("the skill does not copy rule text", () => {
  // A copied sentence would drift from the rule; compare every run of 8 words of the skill against the document.
  const words = (s: string) => s.replace(/[`*|>#\-\[\]()]/g, " ").toLowerCase().split(/\s+/).filter(Boolean);
  const rules = words(doc.slice(doc.indexOf("## Aturan wajib"))).join(" ");
  const mine = words(text);
  for (let i = 0; i + 8 <= mine.length; i++) {
    const run = mine.slice(i, i + 8).join(" ");
    assert.ok(!rules.includes(run), `SKILL.md copies rule text: "${run}"`);
  }
});

test("the skill names the order, the explorer commands and the handed-over files, without requiring a language", () => {
  for (const word of ["modeler", "skeleto-explorer build", "skeleto-explorer check", "skeleto-explorer id", "src/usecase/<area>/<area>.ts", "src/controller/<area>.ts", "Planned", "skill `skeleto`"]) {
    assert.ok(text.includes(word), `SKILL.md must mention ${word}`);
  }
  assert.ok(!text.includes("API.md"), "no API document is handed over");
  assert.ok(["Dart", "TypeScript", "Python"].every((l) => text.includes(l)), "examples must cover more than one language");
  assert.ok(!/\bharus (memakai|menggunakan) (React|Flutter|TypeScript|Dart)/i.test(text));
});
