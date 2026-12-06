import type { App } from "../type.js";
import { esc, pageHead, linkify, type Card, type Page, type View } from "./page.js";
import { drawWires } from "./wires.js";
import { modelOf } from "./state.js";
import { actorCss, actorScript, pickerHtml } from "./picker.js";
import { panZoomCss, panZoomScript, wireCss } from "./style.js";

/** Actors of every move of every state, in the order they first appear; Anyone and Time are actors like the others. */
function actorsOf(app: App): string[] {
  return [...new Set(app.states.flatMap((s) => modelOf(app, s).transitions.map((t) => t.actor)))].sort();
}

const FILE = "states.html";

/** Who can do what, state by state: one page with the state maps and a choice of actor that lights up only that actor's moves, drawn from the code alone. */
export const actorView: View = {
  key: "allstates",
  cards: (app): Card[] => app.states.every((s) => s.members.length === 0) ? [] : [{ href: FILE, label: "All states", summary: `Every state map, with a choice of actor to see which moves it can make · ${actorsOf(app).length} actors`, under: { menu: "State", group: "", first: true } }],
  pages: (app): Page[] => {
    const ids = new Set(app.markers.flatMap((m) => (m.id === undefined ? [] : [m.id])));
    const states = app.states.filter((s) => s.members.length > 0);
    if (states.length === 0) return [];
    const actors = actorsOf(app);
    const sections = states.map((state) => {
      const { model, transitions, titleOf } = modelOf(app, state);
      const rows = transitions.map((t) => `<tr data-actor="${esc(t.actor)}"><td>${t.from === null ? "(birth)" : esc(titleOf(t.from))}</td><td>${esc(titleOf(t.to))}</td><td>${esc(t.actor)}</td><td>${linkify(t.label, ids)}</td></tr>`).join("");
      return `<h2>${esc(state.title || state.name)}</h2><div class="canvas"><div class="stage">${drawWires({ ...model, idPrefix: `${state.name}-` }).svg}</div></div>
<div class="scroll"><table><thead><tr><th>From</th><th>To</th><th>Actor</th><th>Use case or cause</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }).join("");
    const body = `${pageHead("All states", `<p>Pick an actor to light up the moves it can make and fade every other move and every state it cannot reach or leave. Read from the code; Anyone is an actor like the rest, and Time stands for moves the clock makes. Drag to pan; +, - or pinch to zoom.</p>`)}${actors.length === 0 ? `<p class="muted">No state with a move yet.</p>` : pickerHtml(actors)}${sections}`;
    return [{ key: "allstates", file: FILE, label: "All states", title: "All states", body, css: `${panZoomCss}${wireCss}${actorCss}`, script: `${panZoomScript}${actorScript}` }];
  },
};
