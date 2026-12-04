import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { run } from "../src/command.js";
import { drawId, ID_ALPHABET, ID_LENGTH, isId, newIds } from "../src/id.js";

test("the alphabet has 32 distinct characters without the easily confused ones", () => {
  assert.equal(ID_ALPHABET.length, 32);
  assert.equal(new Set(ID_ALPHABET).size, 32);
  for (const bad of "ILOU") assert.ok(!ID_ALPHABET.includes(bad));
  assert.equal(ID_LENGTH, 6);
});

test("an id has the shape the check uses: 6 characters of the alphabet", () => {
  for (let i = 0; i < 200; i++) assert.ok(isId(drawId()));
  for (const bad of ["", "K7M2Q", "K7M2QXX", "k7m2qx", "K7M2QI", "contract-11", "261202082601"]) assert.equal(isId(bad), false, bad);
  assert.ok(isId("K7M2QX"));
});

test("a draw that clashes with an existing id is drawn again", () => {
  const draws = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]; // 000000 first, then 111111
  const pick = (): number => draws.shift() ?? 2;
  assert.deepEqual(newIds(["000000"], 1, pick), ["111111"]);
});

test("--count gives n different ids, even when draws repeat", () => {
  const draws = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]; // 000000 twice, then 111111
  const pick = (): number => draws.shift() ?? 2;
  assert.deepEqual(newIds([], 3, pick), ["000000", "111111", "222222"]);
});

function withApp(source: string, body: (dir: string) => void): void {
  const dir = mkdtempSync(join(tmpdir(), "explorer-id-"));
  try {
    writeFileSync(join(dir, "a.ts"), source);
    body(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("id prints one new id, never one that the code already uses", () => {
  withApp("// Decision K7M2QX (TechDebt): text? => answer\nexport function f(): void {}\n", (dir) => {
    const outcome = run(["id", dir]);
    assert.equal(outcome.code, 0);
    const lines = outcome.out.trimEnd().split("\n");
    assert.equal(lines.length, 1);
    assert.ok(isId(lines[0] ?? ""));
    assert.notEqual(lines[0], "K7M2QX");
  });
});

test("id --count n prints n different ids, in either argument order", () => {
  withApp("export function f(): void {}\n", (dir) => {
    for (const args of [["id", dir, "--count", "25"], ["id", "--count", "25", dir]]) {
      const lines = run(args).out.trimEnd().split("\n");
      assert.equal(lines.length, 25);
      assert.equal(new Set(lines).size, 25);
      assert.ok(lines.every(isId));
    }
  });
});

test("id rejects a bad count or a missing directory with a usage error", () => {
  withApp("export function f(): void {}\n", (dir) => {
    for (const args of [["id"], ["id", dir, "--count"], ["id", dir, "--count", "0"], ["id", dir, "--count", "x"], ["id", dir, "--bogus"]]) assert.equal(run(args).code, 2, args.join(" "));
  });
  assert.equal(run(["id", join(tmpdir(), "no-such-explorer-dir")]).code, 1);
});
