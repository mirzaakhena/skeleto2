import { esc } from "./page.js";

/** Pressing an actor lights up its moves in every diagram and fades the rest; pressing it again, or Everyone, clears it. The choice is in the address (`#actor=Name`) so a reload keeps it. Runs in the page, so it is text. */
export const actorScript = `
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

export const actorCss = `
.picker{display:flex;flex-wrap:wrap;gap:.5em;margin:1em 0}.picker button{font:inherit;padding:.3em .8em;border:1px solid var(--fg);border-radius:1em;background:var(--node);color:var(--fg);cursor:pointer}
.picker button[aria-pressed=true]{background:var(--fg);color:var(--bg)}
svg.pick .e{opacity:.1}svg.pick .e.mine{opacity:1}svg.pick .e.mine .wire{stroke-width:2.8}svg.pick .snode{opacity:.3}svg.pick .snode.mine{opacity:1}
tr.faded{opacity:.35}
`;

/** The actor picker, hidden until its script runs so that a page without script shows no buttons that do nothing; none when there is no actor to pick. */
export function pickerHtml(actors: string[]): string {
  return actors.length === 0 ? "" : `<div class="picker" role="group" aria-label="Actor" hidden><button type="button" data-clear="1" aria-pressed="true">Everyone</button>${actors.map((a) => `<button type="button" data-actor="${esc(a)}" aria-pressed="false">${esc(a)}</button>`).join("")}</div>`;
}
