import { isObject, textsOf } from "../check/util.js";
import type { App, Entity, FlowNode, UseCase } from "../type.js";
import { esc, linkify, type Card, type Page, type View } from "./page.js";

const FILE = "impact.html";

/** How a use case touches an entity. Ordered from the strongest: a cell that holds a stronger kind does not also say `reads`, which means "only reads". */
export type Touch = "born" | "moves" | "domain" | "reads";

const TOUCHES: Touch[] = ["born", "moves", "domain", "reads"];
const MARK: Record<Touch, { glyph: string; word: string }> = {
  born: { glyph: "+", word: "creates" },
  moves: { glyph: "→", word: "moves the state of" },
  domain: { glyph: "ƒ", word: "calls a domain function of" },
  reads: { glyph: "○", word: "only reads, through a gateway," },
};

/** The calls of a flow, branches and loops included, in the order written. */
function callsIn(flow: FlowNode[]): Extract<FlowNode, { kind: "call" }>[] {
  return flow.flatMap((node) => (node.kind === "call" ? [node] : node.kind === "loop" ? callsIn(node.body) : node.kind === "alt" ? node.branches.flatMap((b) => callsIn(b.body)) : []));
}

/** What `useCase` does to each entity, from three readings only: its `transitions` (the entity is the one the state type names), the domain functions it calls (those written in the entity's own file),
 * and the entity names in the parameter and return types of the gateways it takes. The code of a gateway is never read. */
export function touchesOf(app: App, useCase: UseCase): Map<string, Set<Touch>> {
  const found = new Map<string, Set<Touch>>();
  const add = (entity: string, touch: Touch): void => { found.set(entity, (found.get(entity) ?? new Set<Touch>()).add(touch)); };
  const known = new Set(app.entities.map((e) => e.name));
  for (const t of Array.isArray(useCase.data.transitions) ? useCase.data.transitions : []) {
    if (!isObject(t)) continue;
    const entity = app.states.find((s) => s.name === t.state)?.data.entity;
    if (typeof entity !== "string" || !known.has(entity)) continue;
    const from = Array.isArray(t.from) ? t.from : [t.from];
    if (from.some((f) => f === null || f === undefined)) add(entity, "born");
    if (from.some((f) => typeof f === "string")) add(entity, "moves");
  }
  for (const call of callsIn(useCase.flow)) {
    if (call.domain !== true) continue;
    const owner = app.domainFunctions.find((d) => d.name === call.method && d.isEntity);
    const entity = owner === undefined ? undefined : app.entities.find((e) => e.file === owner.file);
    if (entity !== undefined) add(entity.name, "domain");
  }
  for (const param of useCase.params) {
    for (const gateway of app.gateways.filter((g) => g.returns === param.type)) for (const name of gateway.mentions) if (known.has(name)) add(name, "reads");
  }
  for (const [entity, set] of found) if (set.size > 1) set.delete("reads"), found.set(entity, set);
  return found;
}

/** The state types of an entity, which is what its column is grouped by: an entity with none goes to the last group. */
function groupOf(app: App, entity: Entity): string {
  const titles = app.states.filter((s) => s.data.entity === entity.name).map((s) => s.title || s.name);
  return titles.length === 0 ? "" : titles.join(" · ");
}

export function impactPage(app: App): Page {
  const ids = new Set(app.markers.flatMap((m) => (m.id === undefined ? [] : [m.id])));
  const grouped = new Map<string, Entity[]>();
  for (const e of app.entities) grouped.set(groupOf(app, e), [...(grouped.get(groupOf(app, e)) ?? []), e]);
  const keys = [...grouped.keys()].filter((k) => k !== "").concat(grouped.has("") ? [""] : []);
  const columns = keys.flatMap((k) => grouped.get(k) ?? []);
  const touches = app.useCases.map((u) => touchesOf(app, u));
  const unborn = columns.filter((e) => !touches.some((t) => t.get(e.name)?.has("born") === true));

  const top = keys.map((k) => `<th colspan="${grouped.get(k)?.length ?? 1}" scope="colgroup" class="grp">${k === "" ? `<span class="muted">No state type</span>` : esc(k)}</th>`).join("");
  const head = columns.map((e, c) => `<th scope="col" data-c="${c}">${linkify(e.title || e.name, ids)}<br><a class="go" href="entity.html#${esc(e.name)}">card</a>${unborn.includes(e) ? `<br><span class="warn">no use case creates it</span>` : ""}</th>`).join("");
  const rows = app.useCases.map((u, r) => {
    const mine = touches[r] ?? new Map<string, Set<Touch>>();
    const cells = columns.map((e, c) => {
      const set = mine.get(e.name);
      if (set === undefined) return `<td data-r="${r}" data-c="${c}"></td>`;
      const kinds = TOUCHES.filter((t) => set.has(t));
      const tip = `${u.title}: ${kinds.map((t) => `${MARK[t].word} ${e.title || e.name}`).join("; ")}`.replace(/\s*\(:[^()\s]+\)/g, "");
      return `<td data-r="${r}" data-c="${c}"><a class="cell" href="sequence.html#${esc(u.name)}" title="${esc(tip)}" aria-label="${esc(tip)}">${kinds.map((t) => `<span class="t-${t}">${MARK[t].glyph}</span>`).join("")}</a></td>`;
    }).join("");
    const lone = mine.size === 0;
    return `<tr data-r="${r}"><th scope="row" data-r="${r}">${linkify(u.title, ids)}${u.planned || u.skeleton ? ` <span class="muted">(not built yet)</span>` : ""} <a class="go" href="sequence.html#${esc(u.name)}">sequence</a>${lone ? `<br><span class="warn">touches no entity</span>` : ""}</th>${cells}</tr>`;
  }).join("");

  const loose = touches.filter((t) => t.size === 0).length;
  const body = `<h1>Impact</h1><p class="sub">Which use case touches which entity, read from the code: ${app.useCases.length} use cases, ${app.entities.length} entities. ${unborn.length} ${unborn.length === 1 ? "entity is" : "entities are"} created by no use case; ${loose} use ${loose === 1 ? "case touches" : "cases touch"} no entity.</p>
<div class="legend"><span><b class="t-born">+</b> creates the entity: a transition from nothing into a state of it</span><span><b class="t-moves">→</b> moves its state: a transition from another state</span>
<span><b class="t-domain">ƒ</b> calls a domain function written in the entity's file</span><span><b class="t-reads">○</b> only reads: the entity is named in a type of a gateway it takes, and it does neither of the above</span>
<span>Columns are grouped by the state type of the entity. Point at a cell to light up its row and column; click it to open the use case, or the card of the entity from its column.</span></div>
${app.useCases.length === 0 || columns.length === 0 ? `<p class="muted">Nothing to show: the matrix needs at least one use case and one entity.</p>` : `<div class="scroll"><table id="matrix"><thead><tr><th></th>${top}</tr><tr><th scope="col">Use case</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`}`;
  const css = `.legend{display:flex;flex-direction:column;gap:.3em;color:var(--muted);font-size:.87em;margin:1em 0}
#matrix th.grp{text-align:center;border-inline:1px solid var(--line)}#matrix td{text-align:center}#matrix a.go{font-weight:400;font-size:.85em}
#matrix a.cell{display:block;text-decoration:none;font-weight:700;letter-spacing:.1em;padding:.1em .3em}
.t-born,.t-moves{color:var(--accent)}.t-domain{color:var(--timed)}.t-reads{color:var(--muted)}
#matrix .hl{background:color-mix(in srgb,var(--accent) 12%,transparent)}#matrix td.hl a.cell{outline:1px solid var(--accent)}`;
  const script = `(function () {
  const table = document.getElementById("matrix");
  if (!table) return;
  function mark(row, col) {
    for (const el of table.querySelectorAll(".hl")) el.classList.remove("hl");
    if (row === undefined && col === undefined) return;
    for (const el of table.querySelectorAll("[data-r],[data-c]")) { if ((row !== undefined && el.dataset.r === row) || (col !== undefined && el.dataset.c === col)) el.classList.add("hl"); }
  }
  function point(e) { const el = e.target.closest("[data-r],[data-c]"); if (el && table.contains(el)) mark(el.dataset.r, el.dataset.c); }
  table.addEventListener("mouseover", point);
  table.addEventListener("focusin", point);
  table.addEventListener("mouseleave", () => mark());
  table.addEventListener("focusout", () => mark());
})();`;
  return { key: "impact", file: FILE, label: "Impact", title: "Impact", body, css, script };
}

export const impactView: View = {
  key: "impact",
  cards: (app): Card[] => [{ href: FILE, label: "Impact", summary: `${app.useCases.length} use cases by ${app.entities.length} entities: which use case touches which entity` }],
  pages: (app) => [impactPage(app)],
};
