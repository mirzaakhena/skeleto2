import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { run } from "../src/command.js";
import { linkify } from "../src/view/page.js";

function withFixture(files: Record<string, string>, body: (dir: string) => void): void {
  const dir = mkdtempSync(join(tmpdir(), "explorer-small-"));
  try {
    for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
    body(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const STATE_PAGES = ["state-BookAvailability.html", "state-FineStatus.html", "state-LoanStage.html", "state-ReservationStage.html"];
const example = join(dirname(fileURLToPath(import.meta.url)), "..", "example");

function buildTo(dir: string): { out: string; files: Record<string, string>; cleanup: () => void } {
  const out = mkdtempSync(join(tmpdir(), "explorer-build-"));
  const outcome = run(["build", dir, out]);
  assert.equal(outcome.code, 0, outcome.err);
  const files = Object.fromEntries(readdirSync(out).map((name) => [name, readFileSync(join(out, name), "utf8")]));
  return { out, files, cleanup: () => rmSync(out, { recursive: true, force: true }) };
}

/** What every page must satisfy, whatever the application: both colour schemes, nothing from outside, nothing of fixed width, a bar that marks the open page. */
function assertFrame(files: Record<string, string>, pages: string[] = []): void {
  assert.deepEqual(Object.keys(files).sort(), ["index.html", "queue.html", "sequence.html", ...pages].sort());
  for (const [name, whole] of Object.entries(files)) {
    // the geometry inside a diagram (`<svg>`) is its own drawing, scaled by the frame around it; only the page around it must not have a fixed width
    const html = whole.replace(/<svg[\s\S]*?<\/svg>/g, "<svg/>");
    assert.match(html, /^<!doctype html>/, name);
    assert.match(html, /name="viewport"/, name);
    assert.match(html, /color-scheme:light dark/, name);
    assert.match(html, /@media \(prefers-color-scheme:dark\)/, name);
    assert.doesNotMatch(html, /https?:\/\/|\/\/cdn|<link|src=/i, `${name} reaches outside`);
    assert.doesNotMatch(html, /(?:^|[^-\w])(?:min-|max-)?width:\s*\d+(?:px)?\s*[;}]/, `${name} has a fixed width`);
    assert.doesNotMatch(html, /\swidth="/, name);
    assert.match(html, /<nav class="top">/, name);
    for (const target of ["index.html", "queue.html", "sequence.html"]) assert.match(html, new RegExp(`<a href="${target}"`), `${name} links to ${target}`);
    const marked = [...html.matchAll(/<a href="([^"]+)" class="on" aria-current="page"/g)].map((m) => m[1]);
    assert.deepEqual(marked, [name], `${name} marks itself`);
  }
}

test("build on the example writes the index and the queue, framed alike", () => {
  const { files, cleanup } = buildTo(example);
  try {
    assertFrame(files, STATE_PAGES);
    const index = files["index.html"] ?? "";
    assert.match(index, /<a class="card hot" href="queue.html">/);
    assert.match(index, /<a class="card hot" href="queue.html"><b>Queue<\/b><span>\d+ open items? waits? for the owner's answer \(gaps, assumptions and recommendations\)\. Open the queue to answer\.<\/span>/);
    assert.doesNotMatch(index, /planned ·|decisions<\/span>| · \d+ planned/);
    assert.match(index, /Use cases by actor/);
    assert.match(index, /<h3>Pustakawan <span/);
    assert.match(index, /<h3>Anggota <span class="muted">9</);
    assert.match(index, /Perpanjang/i);
    assert.match(index, /\(not built yet\)/);
    assert.match(index, /<a href="sequence.html#implExtendLoan">/);
    assert.match(index, /<a class="card" href="sequence.html">/);
  } finally {
    cleanup();
  }
});

test("the queue has one tab per kind and shows a decision with its origin, question and answer", () => {
  const { files, cleanup } = buildTo(example);
  try {
    const queue = files["queue.html"] ?? "";
    for (const tab of ["gaps", "assumptions", "recommendations", "planned", "shortcuts", "decisions"]) {
      assert.match(queue, new RegExp(`role="tab" data-tab="${tab}"`));
      assert.match(queue, new RegExp(`<section data-tab="${tab}">`));
    }
    assert.match(queue, /<tr id="N7FR0Z">/);
    assert.match(queue, /<span class="muted">TechDebt<\/span><br>Bolehkah buku yang sedang dipinjam diajukan/);
    assert.match(queue, /Tidak bisa diajukan; anggota menunggu/);
    assert.match(queue, /<span class="muted">Recommendation<\/span>/);
    // the recommendation points at an open gap: that is a link to the gap's row
    assert.match(queue, /<a href="queue.html#MHE4PG">MHE4PG<\/a>/);
    assert.match(queue, /<tr id="MHE4PG">/);
    // An id is what people search for and copy: its cell must never be broken over two lines, so a narrow table scrolls instead.
    assert.match(queue, /<td><code class="id">MHE4PG<\/code>/);
    assert.doesNotMatch(queue, /<td><code>[A-Z0-9]{6}<\/code>/);
    assert.match(queue, /code\.id\{white-space:nowrap;overflow-wrap:normal\}/);
    assert.match(queue, /\.scroll\{overflow-x:auto\}/);
    assert.match(queue, /referred to 1×: <code>[^<]*approve_loan.ts:21<\/code>/);
    assert.match(queue, /<td>Loans<\/td>/);
  } finally {
    cleanup();
  }
});

const SMALL = {
  "doing.ts": `/**
 * Anyone does a thing
 *
 * @UseCase {"actor": "anyone"}
 */
export function implDo(): () => void {
  // TechDebt AAAAAA: Is it <fast> enough? Not decided, see (:BBBBBB) and (:CCCCCC).
  // Decision BBBBBB (TechDebt): Who may do it? => Everybody, as (:AAAAAA) says & more.
  return () => {};
}
`,
};

test("a small application is framed alike; an unknown reference is not a link and text is escaped", () => {
  withFixture(SMALL, (dir) => {
    const { files, cleanup } = buildTo(dir);
    try {
      assertFrame(files);
      const queue = files["queue.html"] ?? "";
      assert.match(queue, /<a href="queue.html#BBBBBB">BBBBBB<\/a>/);
      assert.match(queue, /see <a href="queue.html#BBBBBB">BBBBBB<\/a> and CCCCCC\./);
      assert.doesNotMatch(queue, /<a href="queue.html#CCCCCC"/);
      assert.doesNotMatch(queue, /class="summary"|class="chip/);
      assert.match(queue, /<h1>Queue<\/h1>/);
      assert.match(files["index.html"] ?? "", /<b>Queue<\/b><span>\d+ open items? waits? for the owner's answer/);
      assert.match(queue, /nothing waits on them/);
      for (const [name, page] of Object.entries(files)) if (name.endsWith(".html")) assert.doesNotMatch(page, /\(:[A-Z0-9]{6}\)/, name);
      assert.match(queue, /Is it &lt;fast&gt; enough/);
      assert.match(queue, /as <a href="queue.html#AAAAAA">AAAAAA<\/a> says &amp; more/);
      assert.match(files["index.html"] ?? "", /<h3>Anyone <span/);
    } finally {
      cleanup();
    }
  });
});

test("linkify links known ids only and escapes the rest", () => {
  assert.equal(linkify("a <b> (:X1) (:Y2) (Y2)", new Set(["Y2"])), 'a &lt;b&gt; X1 <a href="queue.html#Y2">Y2</a> (Y2)');
});

test("build writes nothing it should not: a missing folder is created, a missing source is an error", () => {
  const out = mkdtempSync(join(tmpdir(), "explorer-build-"));
  try {
    const outcome = run(["build", join(out, "no-such-source"), join(out, "x")]);
    assert.equal(outcome.code, 1);
    assert.match(outcome.err, /skeleto-explorer build:/);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

function sequenceOf(files: Record<string, string>): string {
  return files["sequence.html"] ?? "";
}

test("the sequence page shows one use case at a time, with the flow read from the code", () => {
  const { files, cleanup } = buildTo(example);
  try {
    const page = sequenceOf(files);
    // one section per use case, all but the picked one hidden by the script; the picker, neighbours and the collapsed filter exist
    assert.equal([...page.matchAll(/<section class="seq" id="impl/g)].length, 16);
    for (const id of ["prev", "pick", "next", "q", "f-actor", "f-entity", "f-state", "f-system", "f-status", "f-domain"]) assert.match(page, new RegExp(`id="${id}"`));
    assert.match(page, /<details class="filterbox"><summary id="filter-label">Filter<\/summary>/);
    assert.match(page, /All outside systems/);
    assert.match(page, /<option value="planned">Not built yet<\/option>/);
    // the nav menu on every page, grouped by actor
    for (const html of Object.values(files)) {
      assert.match(html, /<details class="menu">/);
      assert.match(html, /<h4>Pustakawan<\/h4>/);
      assert.match(html, /<a href="sequence.html#implApproveLoan">/);
    }
    // approve_loan: gateways as lifelines, the system, the try/catch frame and the Step wording
    const approve = /<section class="seq" id="implApproveLoan".*?<\/section>/s.exec(page)?.[0] ?? "";
    assert.match(approve, /system: email/);
    assert.match(approve, /<g class="frame try">/);
    assert.match(approve, /Jadwalkan pengingat jatuh tempo · schedule\(\)/);
    assert.match(approve, /findLoan\(\)/);
    assert.match(approve, /class="msg err"/, "a throw is drawn as an error message");
    assert.match(approve, /LoanStage: Requested → Borrowed/);
    assert.match(approve, /<g class="msg dom">/, "domain calls are marked");
    assert.match(approve, /class="v-plain"/, "a second drawing without domain calls");
    assert.match(approve, /data-status="built"/);
    assert.doesNotMatch(approve, /\swidth="/);
  } finally {
    cleanup();
  }
});

test("a use case that is a skeleton is marked as not built instead of drawn", () => {
  const { files, cleanup } = buildTo(example);
  try {
    const planned = [...sequenceOf(files).matchAll(/<section class="seq" id="(impl\w+)"[^>]*data-status="planned".*?<\/section>/gs)];
    assert.ok(planned.length > 0, "the example has a skeleton");
    for (const m of planned) {
      assert.match(m[0], /class="skeleton"/, m[1]);
      assert.match(m[0], /\(not built yet\)/);
      assert.doesNotMatch(m[0], /<svg/, `${m[1]} has no drawing`);
    }
  } finally {
    cleanup();
  }
});

const BRANCHY = {
  "flow.ts": `export type Box = { open(id: string): Promise<void> };
/**
 * Box
 *
 * @Gateway {"system": "disk"}
 */
export function implBox(): Box {
  return { async open() {} };
}
/**
 * Anyone sorts things
 *
 * @UseCase {"actor": "anyone"}
 */
export function implSort(box: Box): () => Promise<void> {
  return async () => {
    for (const id of ["a", "b"]) {
      if (id === "a") continue;
      // Step: Open what is left
      await box.open(id);
    }
    while (Math.random() > 2) {
      break;
    }
    switch (Math.random()) {
      case 1:
        throw new Error("one");
      default:
        break;
    }
  };
}
`,
};

test("a small application: loops, branches, switch, jumps and a throw are drawn; the filters list what exists", () => {
  withFixture(BRANCHY, (dir) => {
    const { files, cleanup } = buildTo(dir);
    try {
      assertFrame(files);
      const page = sequenceOf(files);
      assert.match(page, /<g class="frame loop">/);
      assert.match(page, /<g class="frame switch">/);
      assert.match(page, /↻/);
      assert.match(page, /Open what is left · open\(\)/);
      assert.match(page, /class="msg err"/);
      assert.match(page, /<option value="disk">disk<\/option>/);
      assert.match(page, /<option value="Anyone">Anyone<\/option>/);
      assert.doesNotMatch(page, /class="v-plain"/, "no domain call, so no second drawing");
    } finally {
      cleanup();
    }
  });
});

test("the state map of the example: a page per state with wires, numbered table, timed, planned and derived transitions", () => {
  const { files, cleanup } = buildTo(example);
  try {
    const loan = files["state-LoanStage.html"] ?? "";
    assert.match(loan, /<h1>Tahap peminjaman<\/h1>/);
    // columns come from the phases, and a title is shown whole
    for (const phase of ["Pengajuan", "Masa pinjam", "Selesai"]) assert.match(loan, new RegExp(`class="colno">0\\d</tspan> ${phase}`));
    for (const kind of ["main", "timed"]) assert.match(loan, new RegExp(`<g class="e k-${kind}"`));
    assert.match(loan, / A[\d.]+,5 0 0 [01] /, "bridges at the crossings");
    assert.match(loan, /<canvas|class="canvas"/);
    assert.match(loan, /class="snode" data-key="Requested"/);
    assert.match(loan, /0 · start/);
    // the table: the birth is number 0 and first
    const rows = [...loan.matchAll(/<tr><td>([^<]*)<\/td><td>([^<]*)<\/td>/g)].map((m) => [m[1], m[2]]);
    assert.deepEqual(rows[0], ["0", "(birth)"]);
    assert.match(loan, /<td>System<\/td><td>tanggal jatuh tempo terlewat tanpa pengembalian <span class="muted">· timed<\/span>/);
    assert.match(loan, /<i>not built yet<\/i>/, "the skeleton use case is told apart");
    assert.match(loan, /main path/);
    // the derived state shows the transitions of its source, marked, and writes none of its own
    const book = files["state-BookAvailability.html"] ?? "";
    assert.match(book, /derived from Tahap peminjaman/);
    assert.match(book, /class="e k-main"/);
    // both colour schemes and the pan and zoom frame
    assert.match(loan, /--k-main:#5d9a3a/);
    assert.match(loan, /prefers-color-scheme:dark\)\{:root\{--paper/);
    assert.match(loan, /\.toolbar|class="toolbar/);
    assert.match(loan, /svg\.focus \.e\.on/);
    // every page of a state is in the bar and on the index
    assert.match(files["index.html"] ?? "", /<a class="card" href="state-LoanStage.html">/);
  } finally {
    cleanup();
  }
});

const SMALL_STATE = {
  "order.ts": `/**
 * Order
 *
 * @Entity {}
 */
export type Order = { id: string };

/**
 * Order stage that has a title which is certainly longer than forty characters
 *
 * Where an order is in its life, with (:AAAAAA) open.
 *
 * @State {"entity": "Order", "timed": [{"from": "Placed", "to": "Expired", "when": "nobody pays in time"}]}
 */
export type OrderStage =
  /** A really rather long state title that has to be shown whole and not cut off at all */
  | "Placed"
  | "Paid"
  | "Expired";
`,
  "place.ts": `/**
 * Place an order
 *
 * @UseCase {"actor": "anyone", "transitions": [{"state": "OrderStage", "from": null, "to": "Placed", "main": true}]}
 */
export function implPlace(): () => void {
  // TechDebt AAAAAA: Is a deposit needed?
  return () => {};
}
`,
  "pay.ts": `/**
 * Pay for an order
 *
 * @UseCase {"actor": "Customer", "transitions": [{"state": "OrderStage", "from": "Placed", "to": "Paid"}]}
 */
export function implPay(): () => void {
  // TechDebt Planned Orders: payment is not built yet
  return () => {};
}
`,
};

test("the state map of a small application: skeleton and timed transitions, a long title kept whole, a reference linked", () => {
  withFixture(SMALL_STATE, (dir) => {
    const { files, cleanup } = buildTo(dir);
    try {
      assertFrame(files, ["state-OrderStage.html"]);
      const page = files["state-OrderStage.html"] ?? "";
      const longTitle = "A really rather long state title that has to be shown whole and not cut off at all";
      assert.ok(longTitle.length > 40);
      const lines = [...page.matchAll(/class="nm">([^<]*)</g)].map((m) => m[1]);
      assert.ok(lines.join(" ").includes(longTitle), "the long title is wrapped over lines, not cut");
      assert.doesNotMatch(page, /…/);
      assert.match(page, /<tr><td>0<\/td><td>\(birth\)<\/td><td>A really rather[^<]*<\/td><td>Anyone<\/td><td>Place an order <span class="muted">· main path<\/span>/);
      assert.match(page, /Pay for an order <span class="muted">· <i>not built yet<\/i><\/span>/);
      assert.match(page, /<td>System<\/td><td>nobody pays in time <span class="muted">· timed/);
      assert.match(page, /<g class="e k-planned"/);
      assert.match(page, /<g class="e k-timed"/);
      assert.match(page, /<a href="queue.html#AAAAAA">AAAAAA<\/a> open/);
    } finally {
      cleanup();
    }
  });
});
