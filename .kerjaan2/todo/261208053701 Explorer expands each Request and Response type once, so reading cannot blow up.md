---
type: bug
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-08 05:37
---

## Background
When the explorer reads an application it writes out the shape of every Request and Response type in full, each time a type is named, with no memory of types already written out (only a cycle on the current path stops it). The size therefore grows exponentially with nesting. With a 1 GB heap, a chain of types where each holds the next one twice, used as one Request, builds in 6.5 s at 18 levels and runs out of memory at 21; 11 object types that each refer to all the others run out too. It happens while the application is read, so it hits building the pages, the check command and the transition test helpers. No real application has hit it yet; the reviewer of the earlier memory fix found it.

## How to reproduce
1. Make a small application whose one Request type is T0, with T0 = { a: T1; b: T1 }, T1 = { a: T2; b: T2 }, and so on for 21 levels.
2. Run the explorer's build (or check) on it with a 1 GB heap.
3. The process dies out of memory.

## Request
Reading an application must not grow exponentially with how its types refer to each other: each type is written out once and referred to afterwards. What the explorer reports and shows for ordinary applications must not change; where a type is shown by name instead of in full, a reader can still find its fields.

## Done when
- [ ] The two shapes above (a 25-level chain, and 15 types referring to each other) are read, checked and built with the default heap in a few seconds.
- [ ] A test with such a made-up application fails without the fix and passes with it, in a process with a small heap.
- [ ] For the library example and for the Nukitu source (/Users/mirza/Workspace/nukitu, read only, output outside it) the built pages and the check result are the same as before, or every difference is explained.
- [ ] The checks that compare Request and Response shapes still catch what they caught before, proven by the existing tests.
- [ ] The repository's tests, typecheck and build pass.
