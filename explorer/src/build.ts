import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readApp } from "./read.js";
import { navBar, renderPage, type Page, type View } from "./view/page.js";
import { complexityView } from "./view/complexity.js";
import { entityView } from "./view/entity.js";
import { impactView } from "./view/impact.js";
import { indexView } from "./view/index.js";
import { queueView } from "./view/queue.js";
import { sequenceView } from "./view/sequence.js";
import { stateView } from "./view/state.js";

/** Every view, in the order of the top bar. A ticket that adds a view (state map, sequence, entity diagram) appends it here and nothing else in the shell changes. */
const VIEWS: View[] = [indexView, queueView, stateView, sequenceView, entityView, impactView, complexityView];

/** Reads the code of `root` and writes one static HTML page per page of every view into `out`. It never starts the application; returns the files written. */
export function buildViewer(root: string, out: string): string[] {
  const app = readApp(root);
  const cards = VIEWS.flatMap((view) => view.cards(app));
  const pages: Page[] = [];
  const keys = new Set(VIEWS.map((view) => view.key));
  for (const view of VIEWS) pages.push(...view.pages(app, { has: (key) => keys.has(key), cards }));
  mkdirSync(out, { recursive: true });
  return pages.map((page) => {
    writeFileSync(join(out, page.file), renderPage(page, navBar(cards, page.file)));
    return page.file;
  });
}
