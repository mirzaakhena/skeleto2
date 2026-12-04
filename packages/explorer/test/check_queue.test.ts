import assert from "node:assert/strict";
import { test } from "node:test";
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
