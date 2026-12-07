---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-07 18:49
---

## Background
DEV-16 keeps the prototype outside Skeleto, free in language and form, with only the minimal constraints needed to infer entities and use cases from it (among them a repository layer where the dummy and the API implementation share one interface). An application used as a case study found that this is not enough when the prototype's code is carried on into the real application: after the backend was built, removing the example data took many tickets and hundreds of files, because (1) hundreds of backend tests compared results with the prototype, so removing it meant rewriting tests, and at one point seven business rules lost their guard with no test turning red; (2) one shared folder held example data, imitation logic, types, formulas and display helpers together, imported directly by the screens, so it could not be thrown away as a whole.

The owner, in their words: "Saya ingin kamu masukkan itu sebagai aturan. Tapi ini bukan khusus untuk project Nukitu ya. Aturan ini harus bisa berlaku secara global. Anggap saja Nukitu ini hanya studi kasus."

Proposed and approved by the owner:
1. Four separate places: Screens (display, wording, number format; kept), Contract (the repository interfaces and their data types; kept), Dummy (example data and imitation logic in ONE folder; thrown away whole), API (the implementation that calls the backend; kept).
2. Screens know only the contract; the dummy is chosen at one single wiring point.
3. A guard test from the first day that fails when a screen or the contract imports from the dummy folder.
4. What stays in use after integration (types, formatters, wording) must not live inside the dummy folder.
5. At the saturation point, the rules the dummy runs are written down as rules (Decisions), and backend tests are made from that writing with their own made-up data. The backend is never compared with the dummy.
6. The real application carries no demo mode; if a demo for the client is still needed, its version is tagged in git.
Measure of success: when integration is done, deleting the dummy folder and changing the one wiring point is enough, and every test stays green.

The owner's understanding that matters: what is left behind is the EXAMPLE (the data) of the prototype; the flow, the rules and how the screens compose their sentences are still taken from the prototype.

## Request
Make these rules of the Skeleto rule set, tightening DEV-16, not removing it. Decided by the owner (2026-12-07): they are mandatory ONLY when the prototype's code is carried on to become the application. The owner decides that at the start of the prototype and the answer is written down. A mock-up that will be thrown away keeps only the present minimal constraints. The rules hold for any application and any language or framework of the frontend; no application is named.

## Done when
- [ ] The rule set says that at the start of a prototype the owner decides whether its code is carried on into the application, where that answer is written, and that the rules below are mandatory only then.
- [ ] Each of the six points above and the measure of success is in the rule set (DEV-16 tightened or new numbered rules beside it, numbered as docs/README.md prescribes, each with level and who checks it), with a short reason; a point an existing rule or data principle already covers widens or refers to it instead of repeating it.
- [ ] REVIEW_CHECKLIST.md lists them and says what a reviewer looks for.
- [ ] The discovery skill (and the modeler agent where it matters) asks the owner the carry-on question at the start of the prototype and builds the prototype in that shape when the answer is yes.
- [ ] No rule names Nukitu, money or HTTP specifics beyond what the existing prototype and controller rules already speak of, and none ties the shape to one language or framework.
- [ ] The repository's tests, typecheck and build pass.

## Out of scope
Applying the rules to any application.
