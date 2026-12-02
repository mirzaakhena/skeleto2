import type { App } from "../type.js";
import { esc, linkify, type Card, type Page, type View } from "./page.js";
import { drawWires } from "./wires.js";
import { modelOf } from "./state.js";
import { panZoomCss, panZoomScript, wireCss } from "./style.js";

/** Pressing an actor lights up its moves in every diagram and fades the rest; pressing it again, or Everyone, clears it. The choice is in the address (`#actor=Name`) so a reload keeps it. Runs in the page, so it is text. */
const actorScript = `
(() => {
  const buttons = [...document.querySelectorAll("button[data-actor]")]; if (buttons.length === 0) return;
  const list = (el) => { try { return JSON.parse(el.dataset.actors ?? "[]"); } catch (e) { return []; } };
  const show = (actor) => {
    document.querySelectorAll(".canvas svg").forEach((svg) => {
      svg.classList.toggle("pick", actor !== "");
      svg.querySelectorAll(".e,.snode").forEach((el) => el.classList.toggle("mine", actor !== "" && list(el).includes(actor)));
    });
    document.querySelectorAll("tr[data-actor]").forEach((row) => { row.classList.toggle("faded", actor !== "" && row.dataset.actor !== actor); });
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.actor === actor)));
    document.querySelector("button[data-clear]").setAttribute("aria-pressed", String(actor === ""));
  };
  const fromHash = () => { const m = /^#actor=(.*)$/.exec(location.hash); const name = m === null ? "" : decodeURIComponent(m[1]); show(buttons.some((b) => b.dataset.actor === name) ? name : ""); };
  const set = (actor) => { history.replaceState(null, "", actor === "" ? location.pathname + location.search : "#actor=" + encodeURIComponent(actor)); fromHash(); };
  buttons.forEach((b) => b.addEventListener("click", () => set(b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.actor)));
  document.querySelector("button[data-clear]").addEventListener("click", () => set(""));
  window.addEventListener("hashchange", fromHash);
  document.querySelector(".picker").hidden = false; fromHash();
})();`;

const actorCss = `
.picker{display:flex;flex-wrap:wrap;gap:.5em;margin:1em 0}.picker button{font:inherit;padding:.3em .8em;border:1px solid var(--fg);border-radius:1em;background:var(--node);color:var(--fg);cursor:pointer}
.picker button[aria-pressed=true]{background:var(--fg);color:var(--bg)}
svg.pick .e{opacity:.1}svg.pick .e.mine{opacity:1}svg.pick .e.mine .wire{stroke-width:2.8}svg.pick .snode{opacity:.3}svg.pick .snode.mine{opacity:1}
tr.faded{opacity:.35}
`;

/** Actors of every move of every state, in the order they first appear; Anyone and Time are actors like the others. */
function actorsOf(app: App): string[] {
  return [...new Set(app.states.flatMap((s) => modelOf(app, s).transitions.map((t) => t.actor)))].sort();
}

/** Who can do what, state by state: one page with the state maps and a choice of actor that lights up only that actor's moves, drawn from the code alone. */
export const actorView: View = {
  key: "actors",
  cards: (app): Card[] => [{ href: "actors.html", label: "Actors", summary: `Pick an actor to see which moves of the state maps it can make · ${actorsOf(app).length} actors` }],
  pages: (app): Page[] => {
    const ids = new Set(app.markers.flatMap((m) => (m.id === undefined ? [] : [m.id])));
    const states = app.states.filter((s) => s.members.length > 0);
    const actors = actorsOf(app);
    const sections = states.map((state) => {
      const { model, transitions, titleOf } = modelOf(app, state);
      const rows = transitions.map((t) => `<tr data-actor="${esc(t.actor)}"><td>${t.from === null ? "(birth)" : esc(titleOf(t.from))}</td><td>${esc(titleOf(t.to))}</td><td>${esc(t.actor)}</td><td>${linkify(t.label, ids)}</td></tr>`).join("");
      return `<h2>${esc(state.title || state.name)}</h2><div class="canvas"><div class="stage">${drawWires({ ...model, idPrefix: `${state.name}-` }).svg}</div></div>
<div class="scroll"><table><thead><tr><th>From</th><th>To</th><th>Actor</th><th>Use case or cause</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }).join("");
    const picker = `<div class="picker" role="group" aria-label="Actor" hidden><button type="button" data-clear="1" aria-pressed="true">Everyone</button>${actors.map((a) => `<button type="button" data-actor="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join("")}</div>`;
    const body = `<h1>Actors</h1><p class="sub">Pick an actor to light up the moves it can make and fade every other move and every state it cannot reach or leave. Read from the code; Anyone is an actor like the rest, and Time stands for moves the clock makes. Drag to pan; +, - or pinch to zoom.</p>${actors.length === 0 ? `<p class="muted">No state with a move yet.</p>` : picker}${sections}`;
    return [{ key: "actors", file: "actors.html", label: "Actors", title: "Actors", body, css: `${panZoomCss}${wireCss}${actorCss}`, script: `${panZoomScript}${actorScript}` }];
  },
};
