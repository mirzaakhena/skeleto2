import type { App, CommentMarker } from "../type.js";
import { esc, linkify, type View } from "./page.js";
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
];
/** The tabs in two labelled groups, so the number in a group label says what it counts: the first group is what waits for the owner. */
const GROUPS = [
  { label: "Needs an answer", ids: ["gaps", "assumptions", "recommendations"] },
  { label: "Notes", ids: ["planned", "shortcuts", "decisions"] },
];
const WAITING: CommentMarker["kind"][] = ["Gap", "Assumption", "Recommendation"];

/** How many things wait for the owner: open gaps, assumptions and recommendations. */
export function waitingCount(app: App): number {
  return app.markers.filter((m) => WAITING.includes(m.kind)).length;
}

export const queueView: View = {
  key: "queue",
  cards: (app) => {
    const waiting = waitingCount(app);
    const summary = waiting === 0 ? "Nothing waits for the owner's answer." : `${waiting} open ${waiting === 1 ? "item waits" : "items wait"} for the owner's answer (gaps, assumptions and recommendations). Open the queue to answer.`;
    return [{ href: "queue.html", label: "Queue", summary, hot: waiting > 0 }];
  },
  pages: (app) => {
    const ids = new Set(app.markers.flatMap((m) => (m.id === undefined ? [] : [m.id])));
    const where = (m: CommentMarker): string => {
      const title = titleOf(app, m.owner);
      return `${m.owner === undefined ? "" : `${title === undefined ? "" : `${esc(title)} · `}<code>${esc(m.owner)}</code><br>`}<span class="muted"><code>${esc(m.file)}:${m.line}</code></span>`;
    };
    /** Who refers to a marker: every `(:<id>)` in the code except the marker's own line. */
    const referrers = (m: CommentMarker): string => {
      const from = app.references.filter((r) => r.colon && r.id === m.id && !(r.file === m.file && r.line === m.line));
      return from.length === 0 ? `<br><span class="muted">not referred to</span>` : `<br><span class="muted">referred to ${from.length}×: ${from.map((r) => `<code>${esc(r.file)}:${r.line}</code>`).join(", ")}</span>`;
    };
    const idCell = (m: CommentMarker): string => {
      const age = m.id === undefined ? undefined : ageOf(m.id);
      return m.id === undefined ? "" : `<code class="id">${esc(m.id)}</code>${age === undefined ? "" : `<br><span class="muted">${age} days</span>`}`;
    };
    const row = (m: CommentMarker, cells: string[]): string => `<tr${m.id === undefined ? "" : ` id="${esc(m.id)}"`}>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
    const table = (head: string[], rows: string[]): string => `<div class="scroll"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;

    function body(tab: Tab, list: CommentMarker[]): string {
      if (list.length === 0) return `<p class="muted">Nothing here.</p>`;
      if (tab.id === "planned") return table(["Layer", "Reason", "Where"], list.map((m) => row(m, [esc(m.layer ?? ""), linkify(m.text, ids), where(m)])));
      if (tab.id === "shortcuts") return table(["Reason", "Where"], list.map((m) => row(m, [linkify(m.text, ids), where(m)])));
      // A decision reads `<id> (<origin>): <question> => <decision>`: the origin says what was asked, the question stays beside the answer.
      if (tab.id === "decisions") {
        return table(["Id", "Question", "Decision", "Where"], list.map((m) => row(m, [
          idCell(m),
          `${m.origin === undefined ? "" : `<span class="muted">${esc(m.origin)}</span><br>`}${linkify(m.text, ids)}`,
          m.decision === undefined ? `<span class="warn">no decision written</span>` : linkify(m.decision, ids),
          `${where(m)}${referrers(m)}`,
        ])));
      }
      const head = tab.id === "gaps" ? "Question" : tab.id === "assumptions" ? "Assumption" : "Recommendation";
      return table(["Id", head, "Where"], list.map((m) => row(m, [idCell(m), `${linkify(m.text, ids)}${referrers(m)}`, where(m)])));
    }

    const lists = TABS.map((tab) => ({ tab, list: app.markers.filter((m) => tab.kinds.includes(m.kind)) }));
    const firstFilled = lists.find((l) => l.list.length > 0)?.tab.id;
    const html = `<h1>Queue</h1><p class="sub">Open gaps, assumptions and recommendations wait for an answer from the owner. Planned skeletons, shortcuts and decisions are notes only: nothing waits on them. Read from the comments in the code.</p>
<div class="tabs" role="tablist">${GROUPS.map((g) => {
      const mine = lists.filter((l) => g.ids.includes(l.tab.id));
      const label = `${g.label} · ${mine.reduce((sum, l) => sum + l.list.length, 0)}`;
      return `<div class="tabgroup" role="group" aria-label="${label}"><span class="gl">${label}</span>${mine.map(({ tab, list }) => `<button role="tab" data-tab="${tab.id}"${tab.id === firstFilled ? ' data-first="1"' : ""} aria-selected="false">${tab.label}<span class="n">${list.length}</span></button>`).join("")}</div>`;
    }).join("")}</div>
${lists.map(({ tab, list }) => `<section data-tab="${tab.id}"><h2>${tab.label}</h2>${body(tab, list)}</section>`).join("")}`;
    return [{ key: "queue", file: "queue.html", label: "Queue", title: "Queue", body: html, script: tabScript }];
  },
};
