import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, sep } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { countQueue, printQueue } from "../src/check/queue.js";
import { readApp } from "../src/read.js";
import { withFixture } from "./check_dir.js";

test("the queue counts open assumptions, recommendations, gaps and Planned skeletons, and not decisions or shortcuts", () => {
  const text = [
    "// Decision K7M2QX (TechDebt): open? => closed",
    "// Assumption 4F9T2W: one",
    "// Assumption 5G0V3X: two",
    "// Recommendation ABC123: three",
    "// TechDebt 0Z9Y8X: gap?",
    "// TechDebt Planned Loans: not built",
    "// TechDebt Shortcut: fixed",
    "",
  ].join("\n");
  withFixture({ "a.ts": text }, (directory) => {
    const queue = countQueue(readApp(directory));
    assert.deepEqual(queue, { assumptions: 2, recommendations: 1, gaps: 1, planned: 1 });
    assert.equal(printQueue(queue), "waiting for the owner: 2 assumption(s), 1 recommendation(s), 1 gap(s); 1 planned skeleton(s)\n");
  });
});

test("the controller skeletons of the example carry their open HTTP questions and a Planned skeleton into the queue", () => {
  const example = join(dirname(fileURLToPath(import.meta.url)), "..", "example");
  const app = readApp(example);
  for (const area of ["loan", "fine", "reservation"]) {
    const text = readFileSync(join(example, "controller", `${area}.ts`), "utf8");
    assert.match(text, /^export function mount\w+\(router: Router/m, `${area}: one plain function mounting the routes of the area`);
    assert.match(text, /\/\/ TechDebt [0-9A-Z]{6}: /, `${area}: an open HTTP question as a gap`);
  }
  assert.match(readFileSync(join(example, "controller", "loan.ts"), "utf8"), /\/\/ TechDebt Planned Controller: /);
  const withControllers = countQueue(app);
  let without: ReturnType<typeof countQueue>;
  const copy = mkdtempSync(join(tmpdir(), "controllers-"));
  try {
    cpSync(example, copy, { recursive: true, filter: (source) => !source.includes(`${sep}controller`) });
    without = countQueue(readApp(copy));
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
  assert.equal(withControllers.gaps - without.gaps, 3);
  assert.equal(withControllers.planned - without.planned, 1);
});
