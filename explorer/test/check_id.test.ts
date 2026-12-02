import assert from "node:assert/strict";
import { test } from "node:test";
import { actionAlias, checkFiles, messages, useCase } from "./check_fixture.js";

function withBody(lines: string[]): string {
  return `/**\n * Go on\n *\n * @UseCase {\"actor\": \"Ann\"}\n */\nexport function implGo(): implGoAction {\n  return () => {\n${lines.map((line) => `    ${line}`).join("\n")}\n  };\n}\n${actionAlias("implGo")}`;
}
const errorsOf = (...lines: string[]): string[] => messages(checkFiles({ "a.ts": withBody(lines) }), "error");

test("an id of the right shape is fine for each kind of marker", () => {
  assert.deepEqual(errorsOf("// Decision K7M2QX (TechDebt): open? => chosen", "// Assumption 4F9T2W: assumed", "// Recommendation ABC123: suggested", "// TechDebt 0Z9Y8X: open?"), []);
});

test("an id of the wrong length or alphabet is an error naming the use case", () => {
  for (const bad of ["K7M2Q", "K7M2QXX", "k7m2qx", "K7M2QI", "261201150001", "contract"]) {
    const errors = errorsOf(`// Decision ${bad} (TechDebt): open? => chosen`);
    assert.ok(errors.some((message) => message.includes("implGo") && message.includes(`"${bad}"`)), bad);
  }
  assert.ok(errorsOf("// TechDebt K7M2Q: open?").some((message) => message.includes("TechDebt id")));
});

test("the same id in two comments, in one file or in two, is an error pointing at the first", () => {
  const same = errorsOf("// Decision K7M2QX (TechDebt): q => one", "// Assumption K7M2QX: two");
  assert.equal(same.length, 1);
  assert.ok(same[0]?.includes("K7M2QX") && same[0].includes("a.ts:8"));
  const files = { "a.ts": withBody(["// Decision K7M2QX (TechDebt): q => one"]), "b.ts": withBody(["// TechDebt K7M2QX: two?"]).replace("implGo", "implGo2") };
  assert.ok(messages(checkFiles(files), "error").some((message) => message.includes("K7M2QX") && message.includes("already used")));
});

test("a reference (:<id>) needs a Decision, TechDebt, Assumption or Recommendation with that id", () => {
  for (const [kind, text] of [["Decision", "(TechDebt): q => chosen"], ["TechDebt", "open?"], ["Assumption", "assumed"], ["Recommendation", "suggested"]]) {
    assert.deepEqual(errorsOf(`// ${kind} K7M2QX${(text ?? "").startsWith("(") ? " " : ": "}${text}`, "// see the rule (:K7M2QX)"), [], kind);
  }
  const lost = errorsOf("// see the rule (:K7M2QX)");
  assert.equal(lost.length, 1);
  assert.ok(lost[0]?.includes("K7M2QX") && lost[0].includes("a.ts:8"));
  const invariant = `/**\n * Book\n *\n * @Entity {"invariants": ["One borrower (:K7M2QX)"]}\n */\nexport type Book = { id: string };\n`;
  assert.ok(messages(checkFiles({ "a.ts": invariant }), "error").some((message) => message.includes("(:K7M2QX)")));
});

test("a call such as f(ABC123), a word in parentheses, and a bare (<id>) of no marker are not references", () => {
  assert.deepEqual(errorsOf("const x = f(ABC123);", "// (a note) (WORDS)", "// (ABC123)"), []);
});

test("a bare (<id>) with the id of an existing marker is a warning that it looks like a reference, not an error", () => {
  const findings = checkFiles({ "a.ts": withBody(["// TechDebt K7M2QX: open?", "// see the rule (K7M2QX)"]) });
  assert.deepEqual(messages(findings, "error"), []);
  const warnings = messages(findings, "warning");
  assert.equal(warnings.length, 1);
  assert.ok(warnings[0]?.includes("K7M2QX") && warnings[0].includes("without the colon") && warnings[0].includes("a.ts:9"));
});

test("a Decision needs an origin of TechDebt, Assumption or Recommendation, a => and a question and a decision on both sides", () => {
  for (const origin of ["TechDebt", "Assumption", "Recommendation"]) assert.deepEqual(errorsOf(`// Decision K7M2QX (${origin}): q? => a`), [], origin);
  const origin = errorsOf("// Decision K7M2QX (Gap): q? => a", "// Decision 4F9T2W (): q? => a");
  assert.equal(origin.length, 2);
  assert.ok(origin.every((message) => message.includes("implGo") && message.includes("origin")));
  const noArrow = errorsOf("// Decision K7M2QX (TechDebt): just a sentence");
  assert.equal(noArrow.length, 1);
  assert.ok(noArrow[0]?.includes("K7M2QX") && noArrow[0].includes("=>"));
  const emptyDecision = errorsOf("// Decision K7M2QX (TechDebt): q? =>");
  assert.ok(emptyDecision.length === 1 && emptyDecision[0]?.includes("empty decision"));
  const emptyQuestion = errorsOf("// Decision K7M2QX (TechDebt): => a");
  assert.ok(emptyQuestion.length === 1 && emptyQuestion[0]?.includes("empty question"));
  const old = errorsOf("// Decision K7M2QX: chosen");
  assert.ok(old.length === 1 && old[0]?.includes("not a marker"));
});

test("a marker of the wrong shape is an error; Planned and Shortcut need no id", () => {
  const errors = errorsOf("// Decision without an id", "// TechDebt open question", "// Assumption 4F9T2W without a colon", "// TechDebt Planned Loans: later", "// TechDebt Shortcut: fixed rate");
  assert.equal(errors.length, 3);
  assert.ok(errors.every((message) => message.includes("implGo")));
  assert.ok(errors.some((message) => message.includes("Decision without an id")));
  assert.deepEqual(messages(checkFiles({ "a.ts": useCase("implOk", `{"actor": "Ann"}`) }), "error"), []);
});
