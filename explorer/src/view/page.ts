import type { App } from "../type.js";
import { baseCss, themeHead, themeScript } from "./style.js";

export function esc(text: unknown): string {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** One page of the viewer. `file` is its name in the output folder; `body` goes inside `<main>`; `css` and `script` are what only this page needs. */
export type Page = { key: string; file: string; label: string; title: string; body: string; css?: string; script?: string };

/** One entry of the card list on the index (and of the top bar): what the page is called and a line about what it holds. */
export type Card = { href: string; label: string; summary: string; hot?: boolean; badge?: number; menu?: { group: string; items: { href: string; label: string }[] }[] };

/** A view reads the app and returns its pages. Tickets that add a view append it to `VIEWS` in `build.ts`; nothing else in the shell changes. */
export type View = { key: string; pages: (app: App, links: Links) => Page[]; cards: (app: App) => Card[] };

/** What a page may link to: the pages that exist in this build (a link to a page that is not built would be dead), and the cards of all views. */
export type Links = { has: (key: string) => boolean; cards: Card[] };

const REFERENCE = /\(:([^()\s]+)\)/g;

/** Escapes `text` and shows every `(:<id>)` as the bare id: a link to its marker on the queue page when the id is in `ids`, plain text otherwise. The `(:` and `)` are for the machine in the code. */
export function linkify(text: string, ids: ReadonlySet<string>): string {
  return esc(text).replace(REFERENCE, (whole, id: string) => (ids.has(id) ? `<a href="queue.html#${id}">${id}</a>` : id));
}

/** The bar that stays at the top of every page. It links to every page, so moving between views never needs the Back button, and marks the open one. */
export function navBar(cards: Card[], current: string): string {
  // A card with a `menu` also gets a drop-down of its pages grouped by heading, so a page of many parts is reachable from every page.
  const dropdown = (card: Card): string =>
    card.menu === undefined ? "" : `<details class="menu"><summary aria-label="${esc(card.label)} menu">▾</summary><div>${card.menu.map((g) => `<h4>${esc(g.group)}</h4>${g.items.map((i) => `<a href="${esc(i.href)}">${esc(i.label)}</a>`).join("")}`).join("")}</div></details>`;
  const link = (card: Card): string => `<a href="${esc(card.href)}"${card.href === current ? ' class="on" aria-current="page"' : ""}>${esc(card.label)}${card.badge ? `<span class="pill">${card.badge}</span>` : ""}</a>${dropdown(card)}`;
  return `<nav class="top">${cards.map(link).join("")}<button type="button" class="theme" hidden>Theme</button></nav><script>${themeScript}</script>`;
}

export function renderPage(page: Page, nav: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(page.title)}</title><script>${themeHead}</script><style>${baseCss}${page.css ?? ""}</style></head><body>${nav}<main>${page.body}</main>${page.script === undefined ? "" : `<script>${page.script}</script>`}</body></html>\n`;
}
