import type { CombinationCase } from "../result.js";
import type { App } from "../type.js";
import { actorLabel } from "./index.js";
import { esc, pageHead, type Page, type View } from "./page.js";
import { tabScript } from "./style.js";

type Row = { actor: string; useCase: string; title: string; state: string; stateTitle: string; c: CombinationCase };

const combinationCss = `
.ok{color:var(--accent);font-weight:600}.no{color:var(--timed);font-weight:600}
`;

function rowsOf(app: App, results: Map<string, { cases: unknown; combinations?: CombinationCase[] }>): Row[] {
  return app.useCases.flatMap((u) =>
    (results.get(u.name)?.combinations ?? []).map((c) => ({
      actor: actorLabel(u.data.actor), useCase: u.name, title: u.title, state: c.state, stateTitle: app.states.find((s) => s.name === c.state)?.title || c.state, c,
    })),
  );
}

export const combinationView: View = {
  key: "combinations",
  cards: (app, _unproven, results) => {
    const rows = rowsOf(app, results);
    const refused = rows.filter((r) => r.c.outcome === "refused").length;
    const summary = rows.length === 0 ? "No combination test has run yet. Run the tests, then build again." : `${rows.length} combinations proven by tests · ${refused} refused`;
    return [{ href: "combinations.html", label: "Combinations", summary }];
  },
  pages: (app, links) => {
    const rows = rowsOf(app, links.results);
    const nameOf = (value: string | null): string => (value === null ? "(none)" : esc(value));
    const table = (head: string[], body: string[]): string => `<div class="scroll"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${body.join("")}</tbody></table></div>`;
    const outcome = (c: CombinationCase): string => `<span class="${c.outcome === "allowed" ? "ok" : "no"}">${c.outcome === "allowed" ? "Allowed" : "Refused"}</span>${c.passed ? "" : ` <span class="no">test failed</span>`}`;
    const detail = (r: Row): string => `${esc(r.c.event)}${r.c.refusal === undefined ? "" : `<br><span class="muted">${esc(r.c.refusal)}</span>`}`;
    const effect = (r: Row): string => (r.c.effect === undefined ? "" : esc(r.c.effect));
    // One group per actor, or per state; inside it the rows keep the order the tests ran in.
    const groups = (key: (r: Row) => string, label: (r: Row) => string, head: string[], cells: (r: Row) => string[]): string => {
      const keys = [...new Set(rows.map(key))].sort();
      return keys.map((k) => {
        const mine = rows.filter((r) => key(r) === k);
        return `<h3>${esc(label(mine[0] as Row))} <span class="muted">${mine.length}</span></h3>${table(head, mine.map((r) => `<tr>${cells(r).map((x) => `<td>${x}</td>`).join("")}</tr>`))}`;
      }).join("");
    };
    const empty = `<p class="muted">No combination result was found. The combination tests have not run: run the tests of the application, then build again.</p>`;
    const byActor = groups((r) => r.actor, (r) => r.actor, ["Use case", "State", "Before", "Event", "Outcome", "After", "Effect"],
      (r) => [`${esc(r.title)}<br><code>${esc(r.useCase)}</code>`, esc(r.stateTitle), nameOf(r.c.before), detail(r), outcome(r.c), nameOf(r.c.after), effect(r)]);
    const byState = groups((r) => r.state, (r) => r.stateTitle, ["Before", "Event", "Actor", "Use case", "Outcome", "After", "Effect"],
      (r) => [nameOf(r.c.before), detail(r), esc(r.actor), `${esc(r.title)}<br><code>${esc(r.useCase)}</code>`, outcome(r.c), nameOf(r.c.after), effect(r)]);
    const tabs = `<div class="tabs" role="tablist"><button role="tab" data-tab="actor" data-first="1" aria-selected="false">By actor</button><button role="tab" data-tab="state" aria-selected="false">By state</button></div>`;
    const body = `${pageHead("Combinations", `<p>One row per combination test: the state before, the event, whether the use case allows or refuses it, and what follows. Read from the result files the tests write; what the screen shows is the frontend's.</p>`)}${
      rows.length === 0 ? empty : `${tabs}<section data-tab="actor">${byActor}</section><section data-tab="state">${byState}</section>`}`;
    const page: Page = { key: "combinations", file: "combinations.html", label: "Combinations", title: "Combinations", body, css: combinationCss, script: rows.length === 0 ? undefined : tabScript };
    return [page];
  },
};
