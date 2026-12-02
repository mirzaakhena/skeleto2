import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readApp } from "./read.js";
import { resultsDir, type TransitionCase, type TransitionResult } from "./result.js";

/** What the test says about one run of a use case. */
export type TransitionCheck = {
  /** The directory of the application code, the one `check` and `build` read. */
  root: string;
  /** The name of the use case function, e.g. `implReturnBook`. */
  useCase: string;
  /** What this case is about, shown when it fails. */
  name: string;
  /** The state union that moves, e.g. `LoanStage`. It may be a derived state: the transitions written on its source are then mapped through `derivedFrom`. */
  state: string;
  /** The current value of that state for the thing the use case works on, read from the in-memory gateways; `undefined` when the thing does not exist yet. */
  observe: () => string | undefined | Promise<string | undefined>;
  /** Runs the use case (the `impl` function on in-memory gateways, with the arguments the test fixes). */
  act: () => unknown | Promise<unknown>;
};

type Expected = { entry: number; from: (string | null)[]; to: string };

/** `from` as written in a marker: absent, `null` or empty is a birth, a text or a list of texts is where it may come from. */
function fromList(from: unknown): (string | null)[] {
  const list = Array.isArray(from) ? from.filter((item): item is string => typeof item === "string") : typeof from === "string" ? [from] : [];
  return list.length === 0 ? [null] : list;
}

/** The transitions of the marker that bear on `state`: written on it, or on its source and mapped through `derivedFrom`. */
function expected(transitions: unknown[], state: string, derived: { state: string; map: Record<string, string> } | undefined): Expected[] {
  const found: Expected[] = [];
  transitions.forEach((item, entry) => {
    const t = (typeof item === "object" && item !== null ? item : {}) as Record<string, unknown>;
    if (typeof t.to !== "string") return;
    if (t.state === state) found.push({ entry, from: fromList(t.from), to: t.to });
    else if (derived !== undefined && t.state === derived.state) {
      const mapped = fromList(t.from).map((from) => (from === null ? null : (derived.map[from] ?? from)));
      found.push({ entry, from: [...new Set(mapped)], to: derived.map[t.to] ?? t.to });
    }
  });
  return found;
}

/** Cases of one result file in this process, so the file always holds all of them: one test file per use case writes it. */
const written = new Map<string, TransitionResult>();

/**
 * Reads the value of the state, runs the use case, reads it again, and asserts that the move is one the marker of the use case writes
 * (`from` holds the value before, `to` is the value after; a use case that changes nothing is `from` equal to `to`).
 * The outcome is written to `<root>/../.skeleto/transitions/<useCase>.json`, which `skeleto-explorer build` reads; a failed case is written too, and then thrown.
 */
export async function assertTransition(check: TransitionCheck): Promise<void> {
  const app = readApp(check.root);
  const useCase = app.useCases.find((candidate) => candidate.name === check.useCase);
  const before = (await check.observe()) ?? null;
  const outcome: TransitionCase = { name: check.name, state: check.state, before, after: null, passed: false };
  let problem: string | undefined;
  if (useCase === undefined) problem = `${check.useCase} is not a use case of ${check.root}`;
  else if (!app.states.some((state) => state.name === check.state)) problem = `${check.state} is not a state of the application`;
  else {
    await check.act();
    outcome.after = (await check.observe()) ?? null;
    const derivedData = app.states.find((state) => state.name === check.state)?.data.derivedFrom as { state?: unknown; map?: unknown } | undefined;
    const derived = typeof derivedData?.state === "string" && typeof derivedData.map === "object" && derivedData.map !== null ? { state: derivedData.state, map: derivedData.map as Record<string, string> } : undefined;
    const transitions = Array.isArray(useCase.data.transitions) ? useCase.data.transitions : [];
    const options = expected(transitions, check.state, derived);
    const hit = options.find((option) => option.to === outcome.after && option.from.includes(before));
    if (hit !== undefined) {
      outcome.passed = true;
      outcome.entry = hit.entry;
    } else {
      const wrote = options.map((option) => `${option.from.map((from) => from ?? "(none)").join("|")} -> ${option.to}`).join("; ") || `no transition on ${check.state}`;
      problem = `${check.useCase}: ${check.state} moved ${before ?? "(none)"} -> ${outcome.after ?? "(none)"}, but the marker writes ${wrote}`;
    }
  }
  if (problem !== undefined) outcome.message = problem;
  const dir = resultsDir(check.root);
  const file = join(dir, `${check.useCase}.json`);
  const result = written.get(file) ?? { useCase: check.useCase, transitions: useCase?.data.transitions ?? null, cases: [] };
  result.transitions = useCase?.data.transitions ?? null;
  result.cases = [...result.cases.filter((c) => c.name !== outcome.name), outcome];
  written.set(file, result);
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, `${JSON.stringify(result, null, 2)}\n`);
  assert.equal(problem, undefined, problem);
}
