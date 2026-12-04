import type { App, Area, UseCase } from "../type.js";
import { esc, linkify, type View } from "./page.js";

/** The area a use case sits in: the folder right under `usecase/` that holds its file. */
export function areaOf(app: App, useCase: UseCase): Area | undefined {
  return app.areas.find((area) => useCase.file.startsWith(`${area.folder}/`));
}

/** How the class of an area is written wherever it is shown; a class that is missing or not known is shown as it is, and `check` is what reports it. */
export function classLabel(area: Area): string {
  return area.class ?? "no class";
}

/** The areas: each with its class, the reason, the owner decisions written in its file, and its use cases; an area without use cases is assumed to exist already. */
export const areaView: View = {
  key: "areas",
  cards: (app) => {
    const count = (name: string): number => app.areas.filter((area) => area.class === name).length;
    const summary = app.areas.length === 0 ? "No area file yet." : `${app.areas.length} ${app.areas.length === 1 ? "area" : "areas"}: ${count("Core")} Core, ${count("Supporting")} Supporting, ${count("Generic")} Generic`;
    return [{ href: "areas.html", label: "Areas", summary }];
  },
  pages: (app, links) => {
    const ids = new Set(app.markers.flatMap((m) => (m.id === undefined ? [] : [m.id])));
    const link = (u: UseCase): string => (links.has("sequence") ? `<a href="sequence.html#${esc(u.name)}">${esc(u.title)}</a>` : esc(u.title));
    const section = (area: Area): string => {
      const useCases = app.useCases.filter((u) => areaOf(app, u) === area);
      const decisions = app.markers.filter((m) => m.kind === "Decision" && m.file === area.file);
      return `<section id="${esc(area.name)}"><h2>${esc(area.title || area.name)} <span class="muted id">${esc(area.name)}</span> <b class="class">${esc(classLabel(area))}</b></h2>
${area.file === undefined ? `<p class="warn">This folder has no area file.</p>` : area.description === "" ? `<p class="muted">No reason written.</p>` : `<p class="reason">${linkify(area.description, ids).replace(/\n/g, "<br>")}</p>`}
${decisions.length === 0 ? "" : `<h3>Decisions</h3><ul class="plain">${decisions.map((m) => `<li><code class="id">${esc(m.id ?? "")}</code> ${linkify(m.text, ids)}${m.decision === undefined ? "" : ` <b>=></b> ${linkify(m.decision, ids)}`}</li>`).join("")}</ul>`}
<h3>Use cases <span class="muted">${useCases.length}</span></h3>${useCases.length === 0 ? `<p class="muted">No use cases yet, assumed to exist.</p>` : `<ul class="plain">${useCases.map((u) => `<li>${link(u)}${u.planned ? ' <span class="muted">(not built yet)</span>' : ""}</li>`).join("")}</ul>`}</section>`;
    };
    const body = `<h1>Areas</h1><p class="sub">Each folder under <code>usecase/</code> is an area, classified Core, Supporting or Generic in its own file, <code>usecase/&lt;area&gt;/&lt;area&gt;.ts</code>. Read from those comments.</p>${app.areas.length === 0 ? `<p class="muted">No area folder.</p>` : app.areas.map(section).join("")}`;
    return [{ key: "areas", file: "areas.html", label: "Areas", title: "Areas", body, css: `b.class{font-size:.7em;border:1px solid var(--line);border-radius:.5em;padding:.1em .6em;vertical-align:middle}p.reason{white-space:normal}` }];
  },
};
