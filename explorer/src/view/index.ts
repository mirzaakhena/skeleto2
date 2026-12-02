import type { App } from "../type.js";
import { esc, type View } from "./page.js";

/** `anyone` is the one actor name that is not a person; every other actor is shown as written. */
export function actorLabel(actor: unknown): string {
  return actor === "anyone" ? "Anyone" : typeof actor === "string" && actor !== "" ? actor : "?";
}

/** The index: a card for every view that is built, and the use cases grouped by actor. The cards are asked of the views, so a new view needs no change here. */
export const indexView: View = {
  key: "index",
  cards: () => [{ href: "index.html", label: "Viewer", summary: "" }],
  pages: (app: App, links) => {
    const groups = new Map<string, App["useCases"]>();
    for (const useCase of app.useCases) groups.set(actorLabel(useCase.data.actor), [...(groups.get(actorLabel(useCase.data.actor)) ?? []), useCase]);
    const useCaseLink = (name: string, title: string): string => (links.has("sequence") ? `<a href="sequence.html#${esc(name)}">${esc(title)}</a>` : esc(title));
    const actors = [...groups.keys()].sort();
    const body = `<h1>Viewer</h1><p class="sub">Every page is read from the code. ${app.entities.length} entities, ${app.states.length} states, ${app.useCases.length} use cases, ${app.gateways.length} gateways.</p>
<h2>Views</h2><div class="grid">${links.cards.filter((c) => c.href !== "index.html").map((c) => `<a class="card${c.hot ? " hot" : ""}" href="${esc(c.href)}"><b>${esc(c.label)}</b><span>${esc(c.summary)}</span></a>`).join("")}</div>
<h2>Use cases by actor</h2>${actors.length === 0 ? `<p class="muted">No use case.</p>` : ""}${actors.map((actor) => `<h3>${esc(actor)} <span class="muted">${groups.get(actor)?.length ?? 0}</span></h3><ul class="plain">${(groups.get(actor) ?? []).map((u) => `<li>${useCaseLink(u.name, u.title)}${u.planned ? ' <span class="muted">(not built yet)</span>' : ""}</li>`).join("")}</ul>`).join("")}`;
    return [{ key: "index", file: "index.html", label: "Viewer", title: "Viewer", body }];
  },
};
