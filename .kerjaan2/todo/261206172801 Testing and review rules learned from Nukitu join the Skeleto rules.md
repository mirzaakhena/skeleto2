---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 17:28
---

## Background
The workers and reviewers of the application Nukitu, built on Skeleto, recorded lessons that apply to any application built on Skeleto. The owner asked for the general ones to become rules in the one rule set of Skeleto (the practice documents under docs/ and their list in REVIEW_CHECKLIST.md, with the copy the skill carries), so the rules are applied to Nukitu afterwards and the work there continues. The lessons come from the Nukitu foreman (written in Indonesian, summarised here):

1. Tests share no state: a test file that shares one store or backend makes tests depend on order ("put it last"). Each test prepares its own state and passes when run alone; integration tests are split per area.
2. Tests do not depend on the wall clock: the time is fixed or set by the test; a test that passes at noon and fails at night is a defect.
3. An invariant is tested at other times, not at one fixed time (for example after moving the clock past a deadline, and on a freshly started backend); one source of truth for a computed figure. (Written for money in Nukitu.)
4. A guard test calls what it guards itself; a test that only reads the rest of the tests is empty when run alone and cannot fail.
5. Every new branch has a test proven able to fail (by breaking the code), also a branch on the client or screen side; a use case test and a reading of the code are not enough for a screen branch.
6. Every nested field coming over HTTP is validated (null, text, negative, infinite number) as a coded validation error naming the field, not a 500 or a null or negative value. (Specific to the HTTP edge.)
7. A use case per actor refuses an actor id it does not know (coded not_found) instead of answering for any id. (Specific.)
8. A Decision in the code holds only the owner's words; a choice that is still an open question is written as a Recommendation or Assumption, never as "decided by the owner".
9. An assumption that narrows a Done when is not an owner decision; a comparison test must not make the two sides equal (reordering, dropping a column) until the difference disappears.
10. A new warning from the explorer's check, caused by a change, means the check is not clean (for example a union member without a title, a title over the limit).
11. A display rule (number format) is applied through one formatter and looked up in every formatter the screens use, not only in the function with the same name. (Specific.)
12. An assert.ok without a message that fails can make `tsx --test` spin at 100% CPU with no output: always give a message.
13. Save CPU: while working run only the affected tests (skeleto-explorer affected), the whole suite once at the final gate.

## Request
Turn the lessons into rules of the Skeleto rule set. The owner's condition: the rules must hold for any application built on Skeleto, not only Nukitu. A lesson that is too specific (some of 3, 6, 7, 11 may be) is not written as a rule: raise it to the foreman with `k2 ask`, who discusses it with the owner first. The foreman's recommendation: write 1, 2, 4, 5, 8, 9 and 10 as numbered rules in the fitting practice document (check which of them an existing rule already covers, and widen that rule instead of duplicating it); write 12 and 13 as working notes in the skeleto skill, not as rules of the application; leave 3, 6, 7 and 11 to Nukitu, and ask about any that you think is general after all.

## Done when
- [ ] Each of the lessons 1, 2, 4, 5, 8, 9 and 10 is in the rule set exactly once, as a numbered rule with its level (mandatory or optional) and who checks it, in the practice document that fits it, and listed in REVIEW_CHECKLIST.md; a lesson an existing rule already covers widens that rule and gets no second number.
- [ ] No rule written for this ticket names Nukitu, money or HTTP; each reads right for an application of any kind, and gives a short reason and an example.
- [ ] Lessons 12 and 13 are written as working notes in the skeleto skill.
- [ ] Lessons 3, 6, 7 and 11 are not made rules; each is listed in the ticket's handoff with the reason, or raised as a question.
- [ ] The copy of the checklist and documents that the skill carries is in step with the originals, and the repository's own tests, typecheck and build pass.
- [ ] The handoff lists, per lesson, the rule number it became or why it did not become one, so the foreman can report it to the Nukitu session.

## Out of scope
Applying the rules to Nukitu; the lessons about the kerjaan2 plugin itself.
