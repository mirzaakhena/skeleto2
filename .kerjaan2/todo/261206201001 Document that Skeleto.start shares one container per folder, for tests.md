---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 20:10
---

## Background
`Skeleto.start(directory)` keeps one instance per directory (CLAUDE.md 4.8, and the README). In an application's tests this means every call that starts the application for the same folder gets the same container: the same store, the same scheduler and the same development clock. Tests that start the application therefore influence each other even when each test prepares its own data. The Nukitu application met this: it works around it with a helper that starts a fresh container for each test (starting from a new symlink of the source folder each time, about 200 ms per application) and put one rule in its own CLAUDE.md. Nukitu also suspects, without proof, that this caused three random failures it could not repeat (a 404 twice, one test hanging for 300 seconds).

## Request
Document the behaviour where an application author will read it: the rule about tests that share no state (KOM-15) must say that starting the application twice for one folder gives the same container, so a test that starts the application has to start a fresh one, and show how (the pattern Nukitu uses, written generally). The README says it too, in English, next to the line about one instance per directory. Do not add any API (a reset or a start without the cache is deferred to a separate ticket). Do not turn "run tests one at a time" into a rule: Nukitu measured that forcing one test file at a time made a full run take about 6m50 instead of about 1m50, and the owner cancelled it.

## Done when
- [ ] KOM-15 states that starting the application twice for the same folder in one process gives the same container, which is shared state, and says what a test does about it, with a short example that does not name Nukitu, money or HTTP.
- [ ] The README says the same in English, next to the statement that there is one instance per directory, and says the startup failure notes still apply.
- [ ] No rule asks for tests to run one at a time or for a test concurrency of one.
- [ ] No source code or public API changes; the repository's tests, typecheck and build pass, and the checklist and the skill's copy agree with the documents.
