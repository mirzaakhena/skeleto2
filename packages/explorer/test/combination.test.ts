import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { run } from "../src/command.js";
import { assertCombination } from "../src/transition.js";
import { fineStatusOf, type Fine } from "../example/entity/fine.js";
import type { Context } from "skeleto";
import { memoryLibrary } from "./memory_library.js";
import { implPayFine } from "../example/usecase/fine/pay_fine.js";

const ENTITY = `/**\n * Order\n *\n * @Entity {"invariants": []}\n */\nexport type Order = { readonly id: string };\n\n/**\n * Order stage\n *\n * @State {"entity": "Order"}\n */\nexport type OrderStage =\n  /** Open */\n  | "Open"\n\n  /** Paid */\n  | "Paid";\n`;
const PAY = `/**\n * Pay the order\n *\n * @UseCase {"actor": "Customer", "risk": true, "transitions": [{"state": "OrderStage", "from": "Open", "to": "Paid", "main": true}]}\n */\nexport function implPay(): implPayAction {\n  return () => {};\n}\nexport type implPayAction = ActionHandler<void, void>;\n`;
const example = join(dirname(fileURLToPath(import.meta.url)), "..", "example");
const ctx: Context = { data: {}, traceId: "", date: new Date("2026-12-10T09:00:00Z") };

/** A small application `app` in a temporary folder; the results go next to it, so every case has its own. `build` returns the page of combinations. */
async function withApp(body: (root: string, build: () => string) => Promise<void>): Promise<void> {
  const base = mkdtempSync(join(tmpdir(), "explorer-combination-"));
  const root = join(base, "app");
  try {
    mkdirSync(root);
    writeFileSync(join(root, "order.ts"), ENTITY);
    writeFileSync(join(root, "pay.ts"), PAY);
    await body(root, () => {
      const out = join(base, "out");
      const outcome = run(["build", root, out]);
      assert.equal(outcome.code, 0, outcome.err);
      return readFileSync(join(out, "combinations.html"), "utf8");
    });
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

/** A move of the order's state: the event takes `from` to `to`, or throws when `refuse` is set. */
function pay(root: string, name: string, from: string | undefined, to: string | undefined, over: { before?: string | undefined; outcome?: "allowed" | "refused"; after?: string | undefined; refuse?: boolean } = {}): Promise<void> {
  let value = from;
  return assertCombination({
    root, useCase: "implPay", name, state: "OrderStage", event: "the customer pays",
    before: "before" in over ? over.before : from, outcome: over.outcome ?? "allowed", after: "after" in over ? over.after : to,
    observe: () => value,
    act: () => { if (over.refuse) throw new Error("order cannot be paid"); value = to; },
  });
}

test("a combination as the test says passes, and is written with the actor-less facts the viewer reads", async () => {
  await withApp(async (root, build) => {
    await pay(root, "an open order is paid", "Open", "Paid");
    await pay(root, "a paid order is paid again", "Paid", "Paid", { outcome: "refused", refuse: true });
    const file = JSON.parse(readFileSync(join(root, "..", ".skeleto", "transitions", "implPay.json"), "utf8"));
    assert.deepEqual(file.combinations.map((c: { name: string; outcome: string; passed: boolean }) => [c.name, c.outcome, c.passed]), [["an open order is paid", "allowed", true], ["a paid order is paid again", "refused", true]]);
    assert.equal(file.combinations[1].refusal, "order cannot be paid");
    assert.deepEqual(file.cases, []);
    const page = build();
    // both colour schemes, nothing from outside, no fixed width: the frame every page has, checked here on a page that holds results
    assert.match(page, /@media \(prefers-color-scheme:dark\)\{:root:not\(\[data-theme=light\]\)\{--bg:#14171c/);
    assert.match(page, /:root\[data-theme=dark\]\{--bg:#14171c/);
    assert.doesNotMatch(page, /https?:\/\/|<link|src=|\swidth="/);
    assert.match(page, /<h3>Customer <span class="muted">2<\/span><\/h3>/);
    assert.match(page, /<h3>Order stage <span class="muted">2<\/span><\/h3>/);
    assert.match(page, /Allowed/);
    assert.match(page, /Refused[\s\S]*order cannot be paid/);
    assert.doesNotMatch(page, /test failed/);
  });
});

test("a combination fails when its consequence changes: wrong state after, wrong outcome, wrong state before; the failure is recorded and shown", async () => {
  await withApp(async (root, build) => {
    await assert.rejects(pay(root, "wrong after", "Open", "Paid", { after: "Open" }), /implPay "wrong after": OrderStage is Paid after the event, the test says Open/);
    await assert.rejects(pay(root, "wrong refusal", "Open", "Paid", { outcome: "refused" }), /implPay "wrong refusal": the event was allowed, the test says refused/);
    await assert.rejects(pay(root, "wrong allowed", "Paid", "Paid", { refuse: true }), /implPay "wrong allowed": the event was refused \(order cannot be paid\), the test says allowed/);
    await assert.rejects(pay(root, "wrong before", "Open", "Paid", { before: "Paid" }), /implPay "wrong before": OrderStage was Open before the event, the test says Paid/);
    const page = build();
    assert.equal((page.match(/test failed/g) ?? []).length, 8, "four failures, shown in both groupings");
  });
});

test("the same state, the same name again, replaces the earlier case instead of adding to it", async () => {
  await withApp(async (root) => {
    await assert.rejects(pay(root, "a case", "Open", "Paid", { after: "Open" }));
    await pay(root, "a case", "Open", "Paid");
    const file = JSON.parse(readFileSync(join(root, "..", ".skeleto", "transitions", "implPay.json"), "utf8"));
    assert.equal(file.combinations.length, 1);
    assert.equal(file.combinations[0].passed, true);
  });
});

test("the combinations page says the tests have not run when there is no result file", async () => {
  await withApp(async (_root, build) => {
    const page = build();
    assert.match(page, /No combination result was found\. The combination tests have not run/);
    assert.doesNotMatch(page, /<table>/);
  });
});

test("the library example: combinations of its use cases, by actor and by state, refused ones included", async () => {
  const base = mkdtempSync(join(tmpdir(), "explorer-combination-lib-"));
  try {
    // A copy, because the result file of a use case is written by one test file; the example tests own the one next to the example.
    const root = join(base, "app");
    cpSync(example, root, { recursive: true });
    const library = memoryLibrary();
    await library.saveFine(ctx, { id: "F1", loanId: "L1", memberId: "M1", amount: 5000, issuedAt: new Date("2026-12-01T00:00:00Z") });
    const payFine = implPayFine(library.findFine, library.saveFine);
    const status = async (): Promise<Fine["id"] | undefined> => fineStatusOf((await library.findFine(ctx, "F1")) as Fine);
    const base0 = { root, useCase: "implPayFine", state: "FineStatus", observe: status, act: () => payFine(ctx, { fineId: "F1", now: "2026-12-10T09:00:00Z" }) };
    await assertCombination({ ...base0, name: "unpaid", before: "Unpaid", event: "the member pays", outcome: "allowed", after: "Paid", effect: "settled once" });
    await assertCombination({ ...base0, name: "paid again", before: "Paid", event: "the member pays again", outcome: "refused", after: "Paid", effect: "nothing taken twice" });
    const out = join(base, "out");
    const outcome = run(["build", root, out]);
    assert.equal(outcome.code, 0, outcome.err);
    const page = readFileSync(join(out, "combinations.html"), "utf8");
    assert.match(page, /color-scheme:light dark/);
    assert.match(page, /:root\[data-theme=dark\]\{--bg:#14171c/);
    assert.doesNotMatch(page, /https?:\/\/|<link|src=|\swidth="/);
    assert.match(page, /<h3>Anggota <span class="muted">2<\/span><\/h3>/);
    assert.match(page, /<h3>Status denda <span class="muted">2<\/span><\/h3>/);
    assert.match(page, /the member pays again[\s\S]*fine F1 cannot be paid/);
    assert.match(page, /nothing taken twice/);
    assert.match(readFileSync(join(out, "index.html"), "utf8"), /<b>Combinations<\/b><span>2 combinations proven by tests · 1 refused<\/span>/);
    assert.ok(existsSync(join(base, ".skeleto", "transitions", "implPayFine.json")));
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});
