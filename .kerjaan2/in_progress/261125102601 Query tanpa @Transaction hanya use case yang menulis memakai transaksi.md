---
type: feature
priority: high
lane: standard
labels: [rule-change]
blocked_by: []
related: [261123140801]
touches: [docs/konsep/use-case.md, docs/konsep/gateway.md, docs/teknis/config.md, docs/teknis/wrapper.md, docs/README.md, REVIEW_CHECKLIST.md, README.md]
created: 2026-11-25 10:26
---

## Background

Today every use case must carry `@Transaction`, queries included (UC-16, owner's decision of 2026-11-22, when the old rule B10 was split into UC-7 and UC-16). It is held in place mechanically: the `Database` config refuses to give a gateway anything when no transaction is open, so a use case without `@Transaction` fails at its first gateway call (GW-5, CFG-2). The nukitu session explained this to the owner when the owner noticed a read-only use case marked `@Transaction`.

On 2026-11-25 the owner decided to change the rule: **a use case that depends only on gateways whose contract reads (a query, UC-7) does not use `@Transaction`; only a use case that writes does.** No new marker such as `@ReadOnly` is introduced; the marker is simply left off queries.

For how gateways reach the data, the owner pointed to `getDataSourceFromContext` in `~/Workspace/review-skeleto/example/demo_10_restapi/src/infrastructure/transaction.ts` (line 38): one function for every gateway, read or write, that hands over the transaction carried by the context when there is one, and the plain data source when there is none. A gateway that reads inside a writing use case therefore still reads inside that use case's transaction (what UC-12 and GW-6 to GW-8 rely on for their locks), and a query reads without one.

Consequence the owner accepted with that choice: a writing use case that forgets `@Transaction` no longer fails at its first gateway call; its gateways would quietly write without a transaction. The guard moves from the machine to the reviewer.

## Request

Skeleto's rules say, in one consistent way across every document, that only a use case that writes uses `@Transaction`, that a query does not, and that a gateway reaches its data through the context's transaction when one is open and directly otherwise. The runnable example and the review checklist follow the new rule, and nothing in the rule set still says that every use case needs `@Transaction` or that a gateway fails without a transaction.

## Done when

- [ ] UC-16 says that a use case that writes (depends on at least one gateway whose contract writes) carries `@Transaction`, and that a query (UC-7) does not; its reason names what the transaction protects (several writes together, the locks of read-decide-write, effects waiting for commit) and says that a forgotten `@Transaction` is caught by the reviewer, not at startup.
- [ ] GW-5 and CFG-2 describe the config function in the shape of `getDataSourceFromContext`: the transaction from the context when there is one, otherwise the plain connection; their reasons no longer say that a use case without `@Transaction` fails at its first gateway call.
- [ ] No document under `docs/`, nor `README.md` or `REVIEW_CHECKLIST.md`, still states that every use case or every query needs `@Transaction`, or that a gateway fails without a transaction (checked by searching the words).
- [ ] The README example follows the rule and still runs: its config hands over the transaction or the connection, and its query use case, if it has one, carries no `@Transaction`.
- [ ] `REVIEW_CHECKLIST.md` has the new wording of UC-16 word for word as its title, still checked by the reviewer.
- [ ] `docs/README.md` records the change as the owner's decision of 2026-11-25, beside the note on the 2026-11-22 split of B10.
- [ ] `npm run typecheck`, `npm test` and `npm run build` pass.

## Out of scope

- Changing nukitu: it adapts in its own session once this rule lands (the foreman tells it).
- A marker for read-only transactions (`@ReadOnly` or similar): the owner decided against it.
- Any machine check in Skeleto's code of which use cases write: Skeleto does not read gateway contracts.
