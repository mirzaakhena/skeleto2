---
type: bug
priority: high
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-08 05:03
---

## Background
On the application at /Users/mirza/Workspace/nukitu (built on Skeleto), building the explorer pages fails after about 1.5 minutes with "FATAL ERROR: Ineffective mark-compacts near heap limit Allocation failed - JavaScript heap out of memory" (exit 134), also with an 8 GB heap (NODE_OPTIONS=--max-old-space-size=8192). Node 22.20.0, the packaged explorer installed from vendor/skeleto-explorer-0.0.0.tgz. `skeleto-explorer check src` on the same code passes with 0 errors and 0 warnings. The last build that succeeded was at Nukitu commit a294beb (2026-12-07 21:18); twelve tickets have landed there since (bank account with OTP, a four-step partner profile with admin review, registration OTP, change and forgotten password, fewer customer reads). The cause is not known.

Agents are working in that repository and its worktrees: read it only, change nothing there, and write every build output to a folder outside it.

## How to reproduce
1. In /Users/mirza/Workspace/nukitu (current master), run `skeleto-explorer build src <a folder outside the repository>`.
2. After about 1.5 minutes the process dies with the heap out of memory error and no pages are written.

## Request
Find what uses the memory and fix it, so the explorer builds for an application of this size and keeps building as it grows. Pages may show less of something only where showing all of it is what blows up, and then the page must say that it is cut.

## Done when
- [ ] `build` of the Nukitu source (read only, output outside its repository) finishes with the default Node heap and writes every page; the time and peak memory before and after are recorded.
- [ ] The cause is written down in the handoff, in plain words.
- [ ] A test in the explorer fails without the fix and passes with it, using a small made-up application that has the shape that blew up.
- [ ] For the library example the built pages are the same as before, or each difference is explained; where something is now cut, the page says so.
- [ ] The repository's tests, typecheck and build pass.
