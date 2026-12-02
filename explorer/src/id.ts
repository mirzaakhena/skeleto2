import { randomInt } from "node:crypto";

/**
 * The one place that says what an id looks like: 6 characters from this 32-character alphabet (digits and capitals without I, L, O, U, which are easy to
 * confuse). docs/proses/utang-teknis.md (UTG-8) writes the same alphabet. The id maker and the shape check of `check` both use these.
 */
export const ID_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const ID_LENGTH = 6;

const SHAPE = new RegExp(`^[${ID_ALPHABET}]{${ID_LENGTH}}$`);

export function isId(text: string): boolean {
  return SHAPE.test(text);
}

/** Draws one id. `pick` returns an integer in [0, max); it is a parameter so tests can force a draw. */
export function drawId(pick: (max: number) => number = (max) => randomInt(max)): string {
  let id = "";
  for (let i = 0; i < ID_LENGTH; i++) id += ID_ALPHABET[pick(ID_ALPHABET.length)];
  return id;
}

/** `count` different ids, none of them in `taken`: a draw that clashes is thrown away and drawn again. No counter and no state file. */
export function newIds(taken: Iterable<string>, count: number, pick?: (max: number) => number): string[] {
  const used = new Set(taken);
  const ids: string[] = [];
  while (ids.length < count) {
    const id = drawId(pick);
    if (used.has(id)) continue;
    used.add(id);
    ids.push(id);
  }
  return ids;
}
