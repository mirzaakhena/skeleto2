import assert from "node:assert/strict";
import { test } from "node:test";
import { checkFiles, messages, useCase } from "./check_fixture.js";

function withBody(lines: string[]): string {
  return `/**\n * Go on\n *\n * @UseCase {\"actor\": \"Ann\"}\n */\nexport function implGo(): () => void {\n  return () => {\n${lines.map((line) => `    ${line}`).join("\n")}\n  };\n}\n`;
}
const errorsOf = (...lines: string[]): string[] => messages(checkFiles({ "a.ts": withBody(lines) }), "error");

test("an id of the right shape is fine for each kind of marker", () => {
  assert.deepEqual(errorsOf("// Decision K7M2QX: chosen", "// Assumption 4F9T2W: assumed", "// Recommendation ABC123: suggested", "// TechDebt 0Z9Y8X: open?"), []);
});

test("an id of the wrong length or alphabet is an error naming the use case", () => {
  for (const bad of ["K7M2Q", "K7M2QXX", "k7m2qx", "K7M2QI", "261201150001", "contract"]) {
    const errors = errorsOf(`// Decision ${bad}: chosen`);
    assert.ok(errors.some((message) => message.includes("implGo") && message.includes(`"${bad}"`)), bad);
  }
  assert.ok(errorsOf("// TechDebt K7M2Q: open?").some((message) => message.includes("TechDebt id")));
});

test("the same id in two comments, in one file or in two, is an error pointing at the first", () => {
  const same = errorsOf("// Decision K7M2QX: one", "// Assumption K7M2QX: two");
  assert.equal(same.length, 1);
  assert.ok(same[0]?.includes("K7M2QX") && same[0].includes("a.ts:8"));
  const files = { "a.ts": withBody(["// Decision K7M2QX: one"]), "b.ts": withBody(["// TechDebt K7M2QX: two?"]).replace("implGo", "implGo2") };
  assert.ok(messages(checkFiles(files), "error").some((message) => message.includes("K7M2QX") && message.includes("already used")));
});

test("a reference (<id>) needs a Decision, TechDebt, Assumption or Recommendation with that id", () => {
  for (const [kind, text] of [["Decision", "chosen"], ["TechDebt", "open?"], ["Assumption", "assumed"], ["Recommendation", "suggested"]]) {
    assert.deepEqual(errorsOf(`// ${kind} K7M2QX: ${text}`, "// see the rule (K7M2QX)"), [], kind);
  }
  const lost = errorsOf("// see the rule (K7M2QX)");
  assert.equal(lost.length, 1);
  assert.ok(lost[0]?.includes("K7M2QX") && lost[0].includes("a.ts:8"));
  const invariant = `/**\n * Book\n *\n * @Entity {"invariants": ["One borrower (K7M2QX)"]}\n */\nexport type Book = { id: string };\n`;
  assert.ok(messages(checkFiles({ "a.ts": invariant }), "error").some((message) => message.includes("(K7M2QX)")));
});

test("a call such as f(ABC123) and a word in parentheses are not references", () => {
  assert.deepEqual(errorsOf("const x = f(ABC123);", "// (a note) (WORDS)"), []);
});

test("a marker of the wrong shape is an error; Planned and Shortcut need no id", () => {
  const errors = errorsOf("// Decision without an id", "// TechDebt open question", "// Assumption 4F9T2W without a colon", "// TechDebt Planned Loans: later", "// TechDebt Shortcut: fixed rate");
  assert.equal(errors.length, 3);
  assert.ok(errors.every((message) => message.includes("implGo")));
  assert.ok(errors.some((message) => message.includes("Decision without an id")));
  assert.deepEqual(messages(checkFiles({ "a.ts": useCase("implOk", `{"actor": "Ann"}`) }), "error"), []);
});
