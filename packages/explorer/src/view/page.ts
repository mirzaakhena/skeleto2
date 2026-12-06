import type { TransitionResult } from "../result.js";
import type { App, UseCase } from "../type.js";
import { baseCss, menuScript, themeHead, themeScript } from "./style.js";

export function esc(text: unknown): string {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** One page of the viewer. `file` is its name in the output folder; `body` goes inside `<main>`; `css` and `script` are what only this page needs. */
export type Page = { key: string; file: string; label: string; title: string; body: string; css?: string; script?: string };

/** One entry of the card list on the index (and of the top bar): what the page is called and a line about what it holds. */
export type Card = { href: string; label: string; summary: string; hot?: boolean; under?: { menu: string; group: string; /** the first link of the menu, shown under this card's own label instead of "All of ..." */ first?: boolean }; menu?: { group: string; items: { href: string; label: string }[] }[] };

/** A view reads the app and returns its pages. Tickets that add a view append it to `VIEWS` in `build.ts`; nothing else in the shell changes. */
export type View = { key: string; pages: (app: App, links: Links) => Page[]; cards: (app: App, unproven: Unproven[], results: Map<string, TransitionResult>) => Card[] };

/** A risky use case (`"risk": true`) without a passing transition test, and why it counts as unproven. Read from the result files by `build`; `check` never sees them. */
export type Unproven = { useCase: UseCase; reason: string };

/** The page's title with its About button beside it: what only explains the page (how to read it, its legend) goes behind the button, closed when the page opens. `inner` is HTML. */
export function pageHead(title: string, inner: string): string {
  return `<div class="pagehead"><h1>${title}</h1><details class="about-box"><summary>About</summary><div>${inner}</div></details></div>`;
}

/** What a page may link to: the pages that exist in this build (a link to a page that is not built would be dead), and the cards of all views. */
export type Links = { has: (key: string) => boolean; cards: Card[]; unproven: Unproven[]; results: Map<string, TransitionResult>; /** The use case files that have a test at their mirrored path. */ mirrored: ReadonlySet<string> };

const REFERENCE = /\(:([^()\s]+)\)/g;

/** Escapes `text` and shows every `(:<id>)` as the bare id: a link to its marker on the queue page when the id is in `ids`, plain text otherwise. The `(:` and `)` are for the machine in the code. */
export function linkify(text: string, ids: ReadonlySet<string>): string {
  return esc(text).replace(REFERENCE, (whole, id: string) => (ids.has(id) ? `<a href="queue.html#${id}">${id}</a>` : id));
}

/** The bar that stays at the top of every page. It links to every page, so moving between views never needs the Back button, and marks the open one. */
export function navBar(cards: Card[], current: string): string {
  type Group = { group: string; items: { href: string; label: string }[] };
  type Entry = { label: string; href?: string; home?: string; groups: Group[] };
  // A menu is one button (its label and arrow together) over a drop-down. A card with a `menu` is a menu of its own, whose first link is its own page;
  // cards with the same `under` share one menu, grouped by heading, so a family of pages (the state maps) takes one place in the bar instead of one each.
  const entries: (Card | Entry)[] = [];
  for (const card of cards) {
    if (card.under === undefined) { entries.push(card.menu === undefined ? card : { label: card.label, href: card.href, groups: card.menu }); continue; }
    let entry = entries.find((x): x is Entry => "groups" in x && x.label === card.under?.menu);
    if (entry === undefined) { entry = { label: card.under.menu, groups: [] }; entries.push(entry); }
    if (card.under.first === true) { entry.href = card.href; entry.home = card.label; continue; }
    const group = card.under.group, item = { href: card.href, label: card.label };
    const found = entry.groups.find((g) => g.group === group);
    if (found === undefined) entry.groups.push({ group, items: [item] }); else found.items.push(item);
  }
  const heading = (text: string): string => (text === "" ? "" : `<h4>${esc(text.charAt(0).toUpperCase() + text.slice(1))}</h4>`);
  const link = (href: string, label: string): string => `<a href="${esc(href)}"${href === current ? ' class="on" aria-current="page"' : ""}>${esc(label)}</a>`;
  const menu = (entry: Entry): string => {
    const open = entry.href === current || entry.groups.some((g) => g.items.some((i) => i.href === current));
    const home = entry.href === undefined ? "" : link(entry.href, entry.home ?? `All of ${entry.label}`);
    return `<details class="menu"><summary${open ? ' class="on"' : ""}>${esc(entry.label)}</summary><div>${home}${entry.groups.map((g) => `${heading(g.group)}${g.items.map((i) => link(i.href, i.label)).join("")}`).join("")}</div></details>`;
  };
  const html = entries.map((x) => ("groups" in x ? menu(x) : link(x.href, x.label))).join("");
  return `<nav class="top">${html}<button type="button" class="theme" hidden>Theme</button></nav><script>${themeScript}${menuScript}</script>`;
}

export function renderPage(page: Page, nav: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(page.title)}</title><script>${themeHead}</script><style>${baseCss}${page.css ?? ""}</style></head><body>${nav}<main>${page.body}</main>${page.script === undefined ? "" : `<script>${page.script}</script>`}</body></html>\n`;
}
