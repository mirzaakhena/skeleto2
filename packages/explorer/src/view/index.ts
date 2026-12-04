import type { App } from "../type.js";
import { esc, type View } from "./page.js";
import { tabScript } from "./style.js";

/** `anyone` is the one actor name that is not a person; every other actor is shown as written. */
export function actorLabel(actor: unknown): string {
  return actor === "anyone" ? "Anyone" : typeof actor === "string" && actor !== "" ? actor : "?";
}

/** The index is the Actors page: one tab per actor, each a table of that actor's use cases. The other views are reached from the top bar, so no cards here. */
export const indexView: View = {
  key: "index",
  cards: () => [{ href: "index.html", label: "Actors", summary: "" }],
  pages: (app: App, links) => {
    const groups = new Map<string, App["useCases"]>();
    for (const useCase of app.useCases) groups.set(actorLabel(useCase.data.actor), [...(groups.get(actorLabel(useCase.data.actor)) ?? []), useCase]);
    const useCaseLink = (name: string, title: string): string => (links.has("sequence") ? `<a href="sequence.html#${esc(name)}">${esc(title)}</a>` : esc(title));
    const actors = [...groups.keys()].sort();
    const tab = (i: number): string => `actor-${i}`;
    const row = (u: App["useCases"][number]): string => `<tr><td>${useCaseLink(u.name, u.title)}${u.planned ? ' <span class="muted">(not built yet)</span>' : ""}</td><td><code>${esc(u.name)}</code></td></tr>`;
    const body = `<h1>Actors</h1><p class="sub">Every page is read from the code. ${app.entities.length} entities, ${app.states.length} states, ${app.useCases.length} use cases, ${app.gateways.length} gateways.</p>
${actors.length === 0 ? `<p class="muted">No use case.</p>` : `<div class="tabs" role="tablist">${actors.map((a, i) => `<button role="tab" data-tab="${tab(i)}"${i === 0 ? ' data-first="1"' : ""} aria-selected="false">${esc(a)}<span class="n">${groups.get(a)?.length ?? 0}</span></button>`).join("")}</div>
${actors.map((a, i) => `<section data-tab="${tab(i)}"><div class="scroll"><table><thead><tr><th>Use case</th><th>Name</th></tr></thead><tbody>${(groups.get(a) ?? []).map(row).join("")}</tbody></table></div></section>`).join("")}`}`;
    return [{ key: "index", file: "index.html", label: "Actors", title: "Actors", body, script: actors.length === 0 ? undefined : tabScript }];
  },
};
