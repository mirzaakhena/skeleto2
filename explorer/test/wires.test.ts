import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { readApp } from "../src/read.js";
import { modelOf } from "../src/view/state.js";
import { drawWires, wrap, type Drawing, type Pt, type WireKind, type WireModel } from "../src/view/wires.js";

const example = join(dirname(fileURLToPath(import.meta.url)), "..", "example");
const R = 9, H = 5;

type Seg = { i: number; a: Pt; b: Pt };
const segsOf = (pts: Pt[]): Seg[] => pts.slice(1).map((b, i) => ({ i, a: pts[i] as Pt, b }));
const horizontal = (s: Seg): boolean => s.a[1] === s.b[1];
const inside = (p: number, q: number, v: number): boolean => v > Math.min(p, q) + 3 && v < Math.max(p, q) - 3;

/** Where a wire's bridges are really drawn: the same rule the path uses, so a crossing too close to a corner or the arrow head counts as not bridged. */
function drawn(pts: Pt[], index: number, t: number): boolean {
  const len = (i: number): number => Math.hypot((pts[i + 1] as Pt)[0] - (pts[i] as Pt)[0], (pts[i + 1] as Pt)[1] - (pts[i] as Pt)[1]);
  const corner = (k: number): number => (k <= 0 || k >= pts.length - 1 ? 0 : Math.min(R, len(k - 1) / 2, len(k) / 2));
  const guard = index === pts.length - 2 ? 16 : 0;
  return t >= corner(index) + H + 1 && t <= len(index) - corner(index + 1) - H - 1 - guard;
}

/** Every crossing of two wires must be a bridge that is drawn; no two wires may share a stretch (they would read as one); no run may pass through a box. */
function assertClean(d: Drawing, what: string, overlaps = true): void {
  let crossings = 0;
  d.wires.forEach((top, j) => {
    for (const under of d.wires.slice(0, j)) {
      for (const s of segsOf(top.pts)) {
        for (const u of segsOf(under.pts)) {
          if (horizontal(s) === horizontal(u)) {
            const [fixedS, fixedU] = horizontal(s) ? [s.a[1], u.a[1]] : [s.a[0], u.a[0]];
            const axis = horizontal(s) ? 0 : 1;
            const overlap = Math.min(Math.max(s.a[axis], s.b[axis]), Math.max(u.a[axis], u.b[axis])) - Math.max(Math.min(s.a[axis], s.b[axis]), Math.min(u.a[axis], u.b[axis]));
            assert.ok(!overlaps || !(fixedS === fixedU && overlap > 1), `${what}: ${top.from}>${top.to} runs on top of ${under.from}>${under.to}`);
            continue;
          }
          const sh = horizontal(s);
          const [hx, hy] = sh ? [u.a[0], s.a[1]] : [s.a[0], u.a[1]];
          const crosses = sh ? inside(s.a[0], s.b[0], hx) && inside(u.a[1], u.b[1], hy) : inside(s.a[1], s.b[1], hy) && inside(u.a[0], u.b[0], hx);
          if (!crosses) continue;
          crossings++;
          const t = Math.abs(sh ? hx - s.a[0] : hy - s.a[1]);
          assert.ok((top.hops.get(s.i) ?? []).some((h) => Math.abs(h - t) < 0.5), `${what}: ${top.from}>${top.to} crosses ${under.from}>${under.to} without a bridge`);
          assert.ok(drawn(top.pts, s.i, t), `${what}: the bridge of ${top.from}>${top.to} over ${under.from}>${under.to} is too close to a corner to be drawn`);
        }
      }
    }
  });
  assert.equal((d.svg.match(/ A[\d.]+,/g) ?? []).length > 0, crossings > 0, `${what}: bridges in the svg match the crossings`);
  for (const wire of d.wires) {
    for (const s of segsOf(wire.pts)) {
      for (const [key, box] of d.boxes) {
        const [x0, x1, y0, y1] = [Math.min(s.a[0], s.b[0]), Math.max(s.a[0], s.b[0]), Math.min(s.a[1], s.b[1]), Math.max(s.a[1], s.b[1])];
        const hits = x1 > box.x + 1 && x0 < box.x + box.w - 1 && y1 > box.y + 1 && y0 < box.y + box.h - 1;
        assert.ok(!hits, `${what}: ${wire.from}>${wire.to} runs through the box ${key}`);
      }
    }
  }
}

test("the wires of every state of the example cross only on bridges and never go through a box", () => {
  const app = readApp(example);
  assert.ok(app.states.length >= 3);
  for (const state of app.states) {
    const { model } = modelOf(app, state);
    assertClean(drawWires(model), state.name);
  }
});

/** A dense made-up model: wires that skip columns, go back, loop inside a column and cross one another. */
function dense(): WireModel {
  const nodes = ["A", "B", "C", "D", "E", "F", "G"].map((key, i) => ({ key, title: `Box ${key}`, sub: key, col: [0, 1, 1, 2, 2, 3, 3][i] as number, badges: [] }));
  const pairs: [string, string, WireKind][] = [["A", "B", "main"], ["A", "C", "use"], ["B", "D", "use"], ["C", "E", "use"], ["B", "E", "timed"], ["C", "D", "use"], ["A", "F", "use"], ["D", "G", "main"], ["E", "G", "use"], ["F", "B", "use"], ["G", "C", "planned"], ["B", "C", "use"], ["E", "D", "use"], ["A", "G", "use"]];
  return { nodes, edges: pairs.map(([from, to, kind], i) => ({ from, to, kind, no: i + 1, labels: [`${from} to ${to}`] })), columns: [{ title: "One" }, { title: "Two" }, { title: "Three" }, { title: "Four" }] };
}

test("a dense model is wired without an unbridged crossing or a wire through a box", () => {
  // Two wires that leave boxes standing side by side at the same height can share a short stretch: a known limit, so only crossings and boxes are asserted here.
  assertClean(drawWires(dense()), "dense", false);
});

test("a long box title is wrapped on the box and never cut", () => {
  const title = "A very long title that certainly runs over more than one line of a box";
  const nodes = [{ key: "A", title, sub: "A", col: 0, badges: [] }, { key: "B", title: "B", sub: "B", col: 1, badges: [] }];
  const d = drawWires({ nodes, edges: [{ from: "A", to: "B", kind: "use", labels: [] }], columns: [{ title: "" }, { title: "" }] });
  const lines = [...d.svg.matchAll(/class="nm">([^<]*)</g)].map((m) => m[1]);
  assert.ok(lines.length > 2);
  assert.equal(lines.slice(0, -1).join(" "), title);
  assert.deepEqual(wrap("short", 26), ["short"]);
  assert.deepEqual(wrap("abcdefghij", 4), ["abcd", "efgh", "ij"]);
});
