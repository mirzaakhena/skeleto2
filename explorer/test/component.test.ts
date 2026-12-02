import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { run } from "../src/command.js";
import { readApp } from "../src/read.js";
import { boardOf } from "../src/view/component.js";

const example = join(dirname(fileURLToPath(import.meta.url)), "..", "example");

function withFixture(files: Record<string, string>, body: (dir: string) => void): void {
  const dir = mkdtempSync(join(tmpdir(), "explorer-component-"));
  try {
    for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
    body(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function page(dir: string): string {
  const out = mkdtempSync(join(tmpdir(), "explorer-component-out-"));
  try {
    const outcome = run(["build", dir, out]);
    assert.equal(outcome.code, 0, outcome.err);
    return readFileSync(join(out, "components.html"), "utf8");
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}

const SMALL = {
  "a.ts": `export type Config = { x: number };
/**
 * Make a thing
 *
 * @UseCase {"actor": "Clerk"}
 * @Transaction
 * @Logging
 */
export function implMake(save: Save, other: Other, plain: Plain): Make { return plain as never; }
/**
 * Read a thing
 *
 * @UseCase {"actor": "Clerk"}
 */
export function implLook(find: Find, make: Make): Look { return find as never; }
/**
 * @Gateway {"system": "database", "kind": "write"}
 */
export function implSave(cfg: Config): Save { return cfg as never; }
/**
 * @Gateway {"system": "database", "kind": "read"}
 */
export function implFind(cfg: Config, save: Save): Find { return cfg as never; }
/**
 * @Gateway
 */
export function implOther(cfg: Config): Other { return cfg as never; }
`,
};

test("the board counts the use cases that take each gateway, in parameter order, and finds the unused one", () => {
  withFixture(SMALL, (dir) => {
    const board = boardOf(readApp(dir));
    assert.deepEqual(board.usedBy.get("implSave"), ["implMake"]);
    assert.deepEqual(board.usedBy.get("implFind"), ["implLook"]);
    assert.deepEqual(board.usedBy.get("implOther"), ["implMake"]);
    const make = board.uses.find((x) => x.useCase.name === "implMake");
    assert.deepEqual(make?.legs.map((l) => l.param), ["save", "other"]); // `plain` names no gateway: not a leg
    assert.deepEqual(make?.useCase.additional, ["Transaction", "Logging"]);
    assert.deepEqual(board.uses.find((x) => x.useCase.name === "implLook")?.legs.map((l) => l.target), ["gateway", "useCase"]);
    assert.deepEqual(board.gatewayLegs, [{ from: "implFind", to: "implSave" }]);
  });
});

test("components.html draws shield, labels, kinds and red violations, in both colour schemes, from a small application", () => {
  withFixture(SMALL, (dir) => {
    const html = page(dir);
    assert.match(html, /<h1>Components<\/h1>/);
    assert.equal((html.match(/class="shield"/g) ?? []).length, 1);
    assert.match(html, />@Logging</);
    assert.match(html, /g-write/);
    assert.match(html, /g-read/);
    assert.equal((html.match(/class="e k-use bad"/g) ?? []).length, 2);
    assert.match(html, /2 gateways/);
    assert.match(html, /color-scheme:light dark/);
    assert.match(html, /--bad:#ff8a80/);
    assert.match(html, /marker-end:none/);
    assert.doesNotMatch(html, /https?:\/\//);
  });
});

test("components.html for the library example: one box per gateway function, grouped by outside system, with a ranking", () => {
  const out = mkdtempSync(join(tmpdir(), "explorer-component-out-"));
  try {
    assert.equal(run(["build", example, out]).code, 0);
    const html = readFileSync(join(out, "components.html"), "utf8");
    const app = readApp(example);
    assert.equal(app.gateways.length, 11);
    assert.equal((html.match(/<g class="snode" data-key="g:/g) ?? []).length, 11);
    assert.equal((html.match(/<g class="snode" data-key="s:/g) ?? []).length, 2); // database, email
    assert.equal((html.match(/<g class="snode" data-key="u:/g) ?? []).length, app.useCases.length);
    assert.match(html, /used by \d+/);
    assert.match(html, /Gateways used by the most use cases/);
    assert.match(html, /Gateways no use case uses/);
    assert.match(html, /data-key="g:implFindLoan"/);
    assert.match(html, /@media \(prefers-color-scheme:dark\)/);
    assert.doesNotMatch(html, /https?:\/\//);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});
