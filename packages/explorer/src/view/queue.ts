import type { App, CommentMarker } from "../type.js";
import { esc, pageHead, linkify, type Unproven, type View } from "./page.js";
import { tabScript } from "./style.js";

/** Days since the moment an old-style id was made; the ids of today are random and carry no time, so they have no age. */
function ageOf(id: string): number | undefined {
  const m = /^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})\d{2}$/.exec(id);
  if (m === null) return undefined;
  const made = new Date(2000 + Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]));
  return Math.max(0, Math.floor((Date.now() - made.getTime()) / 86400000));
}

function titleOf(app: App, name: string | undefined): string | undefined {
  if (name === undefined) return undefined;
  return app.useCases.find((u) => u.name === name)?.title ?? app.entities.find((e) => e.name === name)?.title ?? app.states.find((s) => s.name === name)?.title;
}

type Tab = { id: string; label: string; kinds: CommentMarker["kind"][] };
const TABS: Tab[] = [
  { id: "gaps", label: "Open gaps", kinds: ["Gap"] },
  { id: "assumptions", label: "Assumptions", kinds: ["Assumption"] },
  { id: "recommendations", label: "Recommendations", kinds: ["Recommendation"] },
  { id: "planned", label: "Planned skeletons", kinds: ["Planned"] },
  { id: "shortcuts", label: "Shortcuts", kinds: ["Shortcut"] },
  { id: "decisions", label: "Decisions", kinds: ["Decision"] },
  { id: "unproven", label: "Risky, not proven", kinds: [] },
];
/** The tabs in two labelled groups, so the number in a group label says what it counts: the first group is what waits for the owner. */
const GROUPS = [
  { label: "Needs an answer", ids: ["gaps", "assumptions", "recommendations"] },
  { label: "Notes", ids: ["planned", "shortcuts", "decisions"] },
  { label: "Not proven", ids: ["unproven"] },
];
const WAITING: CommentMarker["kind"][] = ["Gap", "Assumption", "Recommendation"];

/** How many things wait for the owner: open gaps, assumptions and recommendations. */
export function waitingCount(app: App): number {
  return app.markers.filter((m) => WAITING.includes(m.kind)).length;
}

/** Column sizes: Id and Where keep their own width (a file path breaks only at a slash), the text column takes what is left; a narrow screen scrolls. */
const queueCss = `.scroll th.c-id,.scroll td.c-id{white-space:nowrap;width:1%}.scroll th.c-where,.scroll td.c-where{min-width:15em;width:1%}.scroll th.c-text,.scroll td.c-text{min-width:16em}.scroll th{white-space:nowrap}
.scroll td code{overflow-wrap:normal;word-break:normal}details.refs{margin-top:.2em}details.refs summary{cursor:pointer;color:var(--muted)}details.refs code{display:block}
.search{margin:0}.search input{font:inherit;width:100%;max-width:28em;border:1px solid var(--line);background:var(--node);color:var(--fg);border-radius:.5em;padding:.35em .7em}.search span{margin-left:.7em;color:var(--muted);font-size:.87em}`;

/**
 * The search box leaves the rows with a cell that contains the typed text, in every tab at once; each tab then counts "matches of all".
 * A link to a row the search hides clears the search, so the item still opens. Runs after `tabScript`, in the page, so it is text; without script the box stays hidden.
 */
export const queueSearchScript = `
(() => {
  const box = document.querySelector(".search"), input = box.querySelector("input"), status = box.querySelector("span");
  const fold = (text) => text.replace(/\\s+/g, " ").toLowerCase();
  // What a reader sees as separate lines must not join into one word; a <wbr> inside a path must not split it.
  const read = (node) => (node.nodeType === 3 ? node.data : node.nodeName === "BR" ? " " : [...node.childNodes].map(read).join("") + (node.nodeName === "CODE" || node.nodeName === "SUMMARY" ? " " : ""));
  const panels = [...document.querySelectorAll("section[data-tab]")].map((panel) => {
    const count = document.querySelector('[role=tab][data-tab="' + panel.dataset.tab + '"] .n');
    const rows = [...panel.querySelectorAll("tbody tr")].map((row) => ({ row, cells: [...row.cells].map((c) => fold(read(c))) }));
    const none = document.createElement("p"); none.className = "muted nomatch"; none.hidden = true; panel.append(none);
    return { count, rows, none, table: panel.querySelector(".scroll"), empty: panel.querySelector(":scope > p:not(.nomatch)"), total: count.textContent };
  });
  const apply = () => {
    const typed = input.value.trim(), wanted = fold(typed); let all = 0;
    panels.forEach((p) => {
      let found = 0;
      p.rows.forEach(({ row, cells }) => { row.hidden = !cells.some((c) => c.includes(wanted)); if (!row.hidden) found++; });
      all += found;
      p.count.textContent = wanted === "" ? p.total : found + " of " + p.total;
      if (p.table) p.table.hidden = wanted !== "" && found === 0;
      if (p.empty) p.empty.hidden = wanted !== "";
      p.none.hidden = wanted === "" || found > 0;
      p.none.textContent = 'No row matches "' + typed + '".';
    });
    status.textContent = wanted === "" ? "" : all + (all === 1 ? " matching row" : " matching rows") + " in all tabs";
  };
  const reveal = (hash) => {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target === null || !target.hidden) return;
    input.value = ""; apply(); target.scrollIntoView();
  };
  input.addEventListener("input", apply);
  window.addEventListener("hashchange", () => reveal(location.hash));
  // Following the link the address already names fires no hashchange, so one is sent: the item's tab opens and a search that hides it clears.
  document.addEventListener("click", (e) => { const link = e.target.closest('a[href^="queue.html#"]'); if (link && link.hash === location.hash) window.dispatchEvent(new HashChangeEvent("hashchange")); });
  box.hidden = false; apply();
})();`;
/** A path may break only after a slash, so a location stays readable instead of splitting letter by letter. */
const path = (p: string): string => esc(p).replace(/\//g, "/<wbr>");
const colClass = (h: string): string => (h === "Id" || h === "Layer" || h === "Use case" ? "c-id" : h === "Where" ? "c-where" : "c-text");

export const queueView: View = {
  key: "queue",
  cards: (app, unproven) => {
    const waiting = waitingCount(app);
    const answer = waiting === 0 ? "Nothing waits for the owner's answer." : `${waiting} open ${waiting === 1 ? "item waits" : "items wait"} for the owner's answer (gaps, assumptions and recommendations). Open the queue to answer.`;
    const risky = unproven.length === 0 ? "" : ` ${unproven.length} risky use ${unproven.length === 1 ? "case has" : "cases have"} no passing transition test.`;
    return [{ href: "queue.html", label: "Queue", summary: answer + risky, hot: waiting > 0 || unproven.length > 0 }];
  },
  pages: (app, links) => {
    const ids = new Set(app.markers.flatMap((m) => (m.id === undefined ? [] : [m.id])));
    const where = (m: CommentMarker): string => {
      const title = titleOf(app, m.owner);
      return `${m.owner === undefined ? "" : `${title === undefined ? "" : `${esc(title)} · `}<code>${esc(m.owner)}</code><br>`}<span class="muted"><code>${path(m.file)}:${m.line}</code></span>`;
    };
    /** Who refers to a marker: every `(:<id>)` in the code except the marker's own line. */
    const referrers = (m: CommentMarker): string => {
      const from = app.references.filter((r) => r.colon && r.id === m.id && !(r.file === m.file && r.line === m.line));
      return from.length === 0 ? `<br><span class="muted">not referred to</span>` : `<details class="refs"><summary>referred to ${from.length}×</summary>${from.map((r) => `<code>${path(r.file)}:${r.line}</code>`).join("")}</details>`;
    };
    const idCell = (m: CommentMarker): string => {
      const age = m.id === undefined ? undefined : ageOf(m.id);
      return m.id === undefined ? "" : `<code class="id">${esc(m.id)}</code>${age === undefined ? "" : `<br><span class="muted">${age} days</span>`}`;
    };
    const row = (m: CommentMarker, cells: string[], heads: string[]): string => `<tr${m.id === undefined ? "" : ` id="${esc(m.id)}"`}>${cells.map((c, i) => `<td class="${colClass(heads[i] ?? "")}">${c}</td>`).join("")}</tr>`;
    const table = (head: string[], rows: string[]): string => `<div class="scroll"><table><thead><tr>${head.map((h) => `<th class="${colClass(h)}">${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;

    function body(tab: Tab, list: CommentMarker[]): string {
      if (list.length === 0) return `<p class="muted">Nothing here.</p>`;
      if (tab.id === "planned") return table(["Layer", "Reason", "Where"], list.map((m) => row(m, [esc(m.layer ?? ""), linkify(m.text, ids), where(m)], ["Layer", "Reason", "Where"])));
      if (tab.id === "shortcuts") return table(["Reason", "Where"], list.map((m) => row(m, [linkify(m.text, ids), where(m)], ["Reason", "Where"])));
      // A decision reads `<id> (<origin>): <question> => <decision>`: the origin says what was asked, the question stays beside the answer.
      if (tab.id === "decisions") {
        return table(["Id", "Question", "Decision", "Where"], list.map((m) => row(m, [
          idCell(m),
          `${m.origin === undefined ? "" : `<span class="muted">${esc(m.origin)}</span><br>`}${linkify(m.text, ids)}`,
          m.decision === undefined ? `<span class="warn">no decision written</span>` : linkify(m.decision, ids),
          `${where(m)}${referrers(m)}`,
        ], ["Id", "Question", "Decision", "Where"])));
      }
      const head = tab.id === "gaps" ? "Question" : tab.id === "assumptions" ? "Assumption" : "Recommendation";
      return table(["Id", head, "Where"], list.map((m) => row(m, [idCell(m), `${linkify(m.text, ids)}${referrers(m)}`, where(m)], ["Id", head, "Where"])));
    }

    const lists = TABS.map((tab) => ({ tab, list: app.markers.filter((m) => tab.kinds.includes(m.kind)), count: tab.id === "unproven" ? links.unproven.length : app.markers.filter((m) => tab.kinds.includes(m.kind)).length }));
    const firstFilled = lists.find((l) => l.count > 0)?.tab.id;
    /** A use case marked `"risk": true` needs a passing transition test (UC-19, UC-22); the tests write result files that `build` reads. */
    const unprovenBody = links.unproven.length === 0 ? `<p class="muted">Every risky use case has a passing transition test.</p>` : table(["Use case", "Why", "Where"], links.unproven.map(({ useCase, reason }) => `<tr id="unproven-${esc(useCase.name)}"><td class="c-id">${esc(useCase.title)}<br><code>${esc(useCase.name)}</code></td><td class="c-text">${esc(reason)}</td><td class="c-where"><span class="muted"><code>${path(useCase.file)}</code></span></td></tr>`));
    const html = `${pageHead("Queue", `<p>Open gaps, assumptions and recommendations wait for an answer from the owner. Planned skeletons, shortcuts and decisions are notes only: nothing waits on them. A risky use case (marked <code>"risk": true</code>) without a passing transition test is listed under Risky, not proven. Read from the comments in the code.</p>`)}
<div class="search" role="search" hidden><input type="search" placeholder="Search the queue" aria-label="Search the queue" autocomplete="off"><span role="status"></span></div>
<div class="tabs" role="tablist">${GROUPS.map((g) => {
      const mine = lists.filter((l) => g.ids.includes(l.tab.id));
      const label = `${g.label} · ${mine.reduce((sum, l) => sum + l.count, 0)}`;
      return `<div class="tabgroup" role="group" aria-label="${label}"><span class="gl">${label}</span>${mine.map(({ tab, count }) => `<button role="tab" data-tab="${tab.id}"${tab.id === firstFilled ? ' data-first="1"' : ""} aria-selected="false">${tab.label}<span class="n">${count}</span></button>`).join("")}</div>`;
    }).join("")}</div>
${lists.map(({ tab, list }) => `<section data-tab="${tab.id}"><h2>${tab.label}</h2>${tab.id === "unproven" ? unprovenBody : body(tab, list)}</section>`).join("")}`;
    return [{ key: "queue", file: "queue.html", label: "Queue", title: "Queue", body: html, css: queueCss, script: `${tabScript}${queueSearchScript}` }];
  },
};
