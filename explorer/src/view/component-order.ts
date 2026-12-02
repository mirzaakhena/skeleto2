/**
 * The order of the component map's columns, searched once per build: the use cases inside their actor, the gateways inside their outside system, and the systems.
 * Two wires from a use case to a gateway whose pins stand in opposite order at the two ends must cross, whatever lanes they take (`wires.ts` can only bridge them),
 * so the search counts those pairs. Groups stay whole: an actor's use cases and a system's gateways never mix with another's, so grouping stays readable.
 * Few places: every order is tried. Many: each item starts at the average place of its neighbours, then items are moved one at a time while that removes crossings.
 * Nothing here is random, so the same application gives the same order.
 */

/** A use case: its actor and the gateways it takes, in parameter order. */
export type OrderUse = { name: string; actor: string; takes: string[] };
/** A gateway: its outside system, when it names one. */
export type OrderGateway = { name: string; system: string | undefined };
export type ColumnOrder = { useCases: string[]; gateways: string[]; systems: string[] };

/** Up to this many orders of one column are all tried. */
const TRY_ALL = 720;
const ROUNDS = 8;

function permutations<T>(list: T[]): T[][] {
  return list.length <= 1 ? [list] : list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p]));
}

const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));

/** Crossing pairs among the wires of a use case to a gateway (one wire per pin, in the pin order of the use case), and among the wires of a gateway to its system. */
export function crossings(uses: OrderUse[], gateways: string[], systemOf: Map<string, string>, systems: string[]): number {
  const gateAt = new Map(gateways.map((g, i) => [g, i]));
  const wires: [number, number][] = [];
  uses.forEach((u, ui) => u.takes.forEach((g, pin) => { if (gateAt.has(g)) wires.push([ui * 1000 + pin, gateAt.get(g) as number]); }));
  let count = 0;
  for (const [i, p] of wires.entries()) for (const q of wires.slice(i + 1)) if ((p[0] - q[0]) * (p[1] - q[1]) < 0) count++;
  const systemAt = new Map(systems.map((s, i) => [s, i]));
  const reach = gateways.flatMap((g, i) => (systemOf.has(g) ? [[i, systemAt.get(systemOf.get(g) as string) ?? 0] as [number, number]] : []));
  for (const [i, p] of reach.entries()) for (const q of reach.slice(i + 1)) if ((p[0] - q[0]) * (p[1] - q[1]) < 0) count++;
  return count;
}

/** Moves `list[i]` to the place `j` of a copy. */
function moved<T>(list: T[], i: number, j: number): T[] {
  const copy = [...list];
  copy.splice(j, 0, copy.splice(i, 1)[0] as T);
  return copy;
}

/** Improves `groups` (a list of lists, each kept whole): while it lowers `cost`, an item goes to its best place inside its group and, when `movable`, a group to its best place among the groups. */
function improve<T>(groups: T[][], cost: (groups: T[][]) => number, movable: boolean): T[][] {
  let current = groups.map((g) => [...g]);
  let best = cost(current);
  /** The best of the moves of one list, applied when it beats the cost so far. */
  const settle = (size: number, place: (i: number, j: number) => T[][]): boolean => {
    let any = false;
    for (let i = 0; i < size; i++) {
      let pick: T[][] | undefined;
      for (let j = 0; j < size; j++) {
        if (i === j) continue;
        const trial = place(i, j), c = cost(trial);
        if (c < best) { best = c; pick = trial; }
      }
      if (pick !== undefined) { current = pick; any = true; }
    }
    return any;
  };
  for (let round = 0, better = true; better && round < ROUNDS; round++) {
    better = false;
    for (let g = 0; g < current.length; g++) better = settle((current[g] as T[]).length, (i, j) => current.map((x, k) => (k === g ? moved(x, i, j) : x))) || better;
    if (movable) better = settle(current.length, (i, j) => moved(current, i, j)) || better;
  }
  return current;
}

/** The order of the three columns, from the use cases already in their starting order (actors, then name). */
export function orderColumns(uses: OrderUse[], gateways: OrderGateway[]): ColumnOrder {
  const actors = [...new Set(uses.map((u) => u.actor))];
  const byActor = actors.map((a) => uses.filter((u) => u.actor === a));
  const useRow = new Map(uses.map((u, i) => [u.name, i]));
  const systemOf = new Map(gateways.flatMap((g) => (g.system === undefined ? [] : [[g.name, g.system] as [string, string]])));
  const mean = (places: number[]): number => (places.length === 0 ? Infinity : places.reduce((a, b) => a + b, 0) / places.length);
  const takenBy = (g: string): number[] => uses.filter((u) => u.takes.includes(g)).map((u) => useRow.get(u.name) ?? 0);
  // a group per system, and one of its own for a gateway with none; the ones nobody takes come last
  const groupsOf = new Map<string, string[]>();
  for (const g of gateways) groupsOf.set(g.system ?? `\0${g.name}`, [...(groupsOf.get(g.system ?? `\0${g.name}`) ?? []), g.name]);
  const start = [...groupsOf.values()].map((names) => [...names].sort((a, b) => mean(takenBy(a)) - mean(takenBy(b)) || a.localeCompare(b)))
    .sort((a, b) => mean(a.flatMap(takenBy)) - mean(b.flatMap(takenBy)) || (a[0] as string).localeCompare(b[0] as string));
  const systemsOf = (groups: string[][]): string[] => groups.flatMap((g) => (systemOf.has(g[0] as string) ? [systemOf.get(g[0] as string) as string] : []));
  const flatUses = (groups: OrderUse[][]): OrderUse[] => groups.flat();

  let gateGroups = start, useGroups = byActor;
  const costG = (groups: string[][]): number => crossings(flatUses(useGroups), groups.flat(), systemOf, systemsOf(groups));
  const costU = (groups: OrderUse[][]): number => crossings(flatUses(groups), gateGroups.flat(), systemOf, systemsOf(gateGroups));
  const small = (groups: unknown[][]): boolean => groups.reduce((n, g) => n * factorial(g.length), factorial(groups.length)) <= TRY_ALL;
  if (small(gateGroups)) {
    let bestCost = costG(gateGroups);
    const arrange = (groups: string[][]): string[][][] => permutations(groups).reduce<string[][][]>((all, order) => {
      const lists = order.map((g) => permutations(g));
      const walk = (i: number, chosen: string[][]): string[][][] => (i === lists.length ? [chosen] : (lists[i] as string[][]).flatMap((p) => walk(i + 1, [...chosen, p])));
      return [...all, ...walk(0, [])];
    }, []);
    for (const trial of arrange(gateGroups)) { const c = costG(trial); if (c < bestCost) { bestCost = c; gateGroups = trial; } }
  }
  for (let round = 0; round < 3; round++) {
    gateGroups = improve(gateGroups, costG, true);
    useGroups = improve(useGroups, costU, false);
  }
  return { useCases: flatUses(useGroups).map((u) => u.name), gateways: gateGroups.flat(), systems: systemsOf(gateGroups).filter((s, i, all) => all.indexOf(s) === i) };
}
