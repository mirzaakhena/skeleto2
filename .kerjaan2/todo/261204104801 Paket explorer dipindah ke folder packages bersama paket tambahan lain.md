---
type: task
priority: high
lane: standard
solo: true
labels: []
blocked_by: []
related: [261204091902]
touches: [explorer, packages/explorer, package.json, package-lock.json, tsconfig.json, skills/skeleto/scripts/install.sh, skills/skeleto/SKILL.md, agents/modeler.md, docs, README.md, REVIEW_CHECKLIST.md, CLAUDE.md, test/agent-modeler.test.ts, test/plugin.test.ts, test/readme.test.ts, .gitignore, TEMUAN.md]
created: 2026-12-04 10:48
---

## Background

Repo skeleto berisi inti Skeleto dan satu paket tambahan, explorer (pemeriksa `check` dan viewer), di folder `explorer/` di akar repo. Paket tambahan kedua, controller Express (tiket 261204091902), akan menyusul. Pemilik memutuskan (2026-12-04) bahwa semua paket tambahan dimasukkan dalam satu folder akar bernama `packages/`: `packages/explorer/` dan kelak `packages/express/`. Nama `plugin` dihindari karena repo ini sudah punya plugin Claude Code. Sekitar 70 berkas menyebut path `explorer/` (dokumen, skill, agent, tes, skrip pemasangan, daftar workspace). Pemindahan dikerjakan sendirian dan paling awal, sebelum tiket gelombang pertama yang banyak mengubah explorer, supaya tidak bentrok saat digabung.

## Request

Explorer berada di folder paket bersama, semua rujukan ke letak lamanya diperbarui, dan perilakunya tidak berubah sedikit pun.

## Done when

- [ ] Explorer berada di folder paket bersama di akar repo, dan letak lamanya tidak ada lagi.
- [ ] Daftar workspace, skrip npm, skrip pemasangan skill, dan tes mengikuti letak baru; perintah explorer tetap berjalan sama seperti sebelumnya.
- [ ] Semua dokumen, skill, agent, README, CLAUDE.md, dan REVIEW_CHECKLIST yang menyebut letak explorer diperbarui; tidak ada rujukan ke letak lama yang tersisa (kecuali catatan sejarah di TEMUAN.md dan arsip).
- [ ] Keputusan tercatat di TEMUAN.md.
- [ ] Typecheck, tes, dan build lulus, termasuk tes explorer.

## Out of scope

Membuat paket Express (tiket 261204091902); mengubah perilaku explorer.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Solo, first: moves explorer/ to packages/explorer/ (~70 files cite the path); every other ticket of the batch changes explorer or the docs that cite it, so all wait for it
- Lane standard: a move across many files and the workspace setup; behaviour unchanged, proven by the full test suite
- 2026-12-04 moved to todo: Owner approved wave 1 (2026-12-04)
