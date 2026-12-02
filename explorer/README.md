# skeleto-explorer

Reads a Skeleto application from its code and comments into plain data. It is a separate, private package in this repository (the core is unchanged
and `npm pack` of the core does not contain it). Everything it knows comes from TypeScript files: JSDoc markers and `//` comments. It reads no
documentation or configuration file of the application, and it never starts the application.

```
skeleto-explorer read [dir] [--json]   print what is read (default dir: src), as text or JSON; reports no findings
skeleto-explorer check <dir>           report errors and warnings; exit code 1 on errors, warnings do not change it
skeleto-explorer build <dir> <out>     recognised, not available yet
skeleto-explorer id <dir> [--count <n>]  print n new ids (default 1): 6 random characters, unused in the code of dir
```

## The reader

`src/read.ts` and `src/flow.ts` are the only files that import `ts-morph`; everything else takes the plain data they return (`src/type.ts`).

- Files: the `.ts` files under the directory, with the core's `DEFAULT_EXCLUDE` (no option to change it). `src/source.ts` walks the tree because the core does not export its walker.
- Markers: read by the core's own `../../src/decorator.ts`, so the explorer and the core agree on what a marker is. Only the JSDoc block right above a declaration counts. A change in that file is
  caught by the explorer tests, which `npm test` at the root runs after the core tests. The explorer build compiles it along (`dist/src/decorator.js`).
- Titles: the first line of a JSDoc description is the title, the rest is the explanation.
- Output: use cases (actor, transitions, title, flow), gateways (system), entities (fields, types, `@Ref`, invariants), states (members, phases, timed, derived), value types
  (a union of string literals without `@State`), domain functions (top-level functions that are not components), and comment markers
  (`TechDebt`: `<id>: question` / `Planned <layer>: reason` / `Shortcut: reason`; `Decision`, `Assumption`, `Recommendation`: `<id>: text`; `// Step: words`).
- Keys are kept as written. The data of a marker is `data`; what could not be read (invalid JSON, data that is not an object) is `problems` of that component. Nothing is judged here.

`example/` is a library-loan application, copied from the prototype (skeleto-lab, commit `ede93f5`). It is only ever read, never started, and it is the input of the tests;
`test/example.expected.json` is what the reader must return for it (`UPDATE_GOLDEN=1 npx tsx --test test/read.test.ts` rewrites it after an intended change).

## Rules for `check` (owner, 2026-12-02), for tickets 261201211201 and 261201211202

Implemented in `src/check.ts` and one file per group under `src/check/` (`keys.ts`, `actor.ts`, `state.ts` by ticket 261201211201: the key list, rules 4 to 6 and everything about states; ticket 261201211202 adds its groups to the list in `check.ts`). Everything checked is an error (non-zero exit) except six warnings:

1. a field without a title;
2. a value type, or a value, without a title;
3. a title longer than 40 characters after trimming (exactly 40 is fine);
4. an actor used by one use case only;
5. a use case that writes a transition on a derived state;
6. a state member that is in no phase.

A state that nothing leaves is a legitimate dead end and is not reported; only a state that is never reached is.

Known keys; any other key is an error:

| Marker | Keys |
| --- | --- |
| `@UseCase` | `actor`, `transitions` (each: `state`, `from`, `to`, `main`, `when`) |
| `@Gateway` | `system` |
| `@Entity` | `invariants` |
| `@State` | `entity`, `timed` (each: `from`, `to`, `when`), `phases` (each: `title`, `members`), `derivedFrom` (`state`, `map`) |
| `@Ref` | `entity` |

The comment markers (`TechDebt`, `Decision`, `Assumption`, `Recommendation`, `Step`) are not JSON keys; tickets 261201211202, 261201211204 and 261201211207 cover them.
