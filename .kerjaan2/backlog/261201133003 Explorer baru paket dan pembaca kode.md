---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: []
touches: [explorer/, package.json]
created: 2026-12-01 13:30
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133003 (paket dan pembaca), 261201211201 (check penanda, aktor, keadaan), 261201211202 (check judul, tipe nilai, id, rujukan, Step, antrean). Pertanyaan yang tercatat pada tiket ini berlaku untuk ketiganya. Pemilik (2026-12-01) meninggalkan scenario-explorer: viewer baru dibangun dari awal, memakai prototipe sebagai dasar. Proyek lama tidak dipindahkan, tidak diubah, dan tidak dibaca. Semua yang dibutuhkan viewer dibaca dari kode lewat penanda JSDoc dan komentar, tanpa berkas dokumentasi atau konfigurasi dari aplikasi (TEMUAN.md bagian 21). Tiket pemindahan 261201103901 dibatalkan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Dikonfirmasi pemilik (2026-12-01): paket baru ini hidup di folder `explorer/` di repo ini (satu repo, dua paket, inti tidak berubah).

## Request

Paket `explorer/` dengan pembaca kode, perintah yang mencetak apa yang dibaca, dan contoh perpustakaan disalin sebagai masukan tes. Pembaca (satu-satunya yang mengimpor ts-morph) mengubah kode aplikasi menjadi data biasa. Pemeriksaan (`check`) dikerjakan tiket 261201211201 dan 261201211202.

## Done when

- [ ] `explorer/` punya `package.json` sendiri, dependensi sendiri, tes sendiri, dan skrip akar menjalankan tesnya; `npm pack` inti tidak memuat `explorer/`; inti tidak mendapat dependensi baru.
- [ ] Pembaca menghasilkan, tanpa konfigurasi dari aplikasi: use case (aktor, transisi, judul, alur), gateway (sistem luar), entity (field, tipe, relasi `@Ref`, aturan), tipe keadaan (anggota, fase, waktu, turunan), tipe nilai bernama, fungsi domain, dan penanda komentar (`TechDebt`, `Decision`, `Assumption`, `Recommendation`, `Step`).
- [ ] Ada perintah yang mencetak apa yang dibaca dari sebuah direktori (use case, gateway, entity, keadaan, tipe nilai, fungsi domain, penanda komentar) sebagai teks atau JSON, tanpa melaporkan temuan apa pun.
- [ ] Contoh perpustakaan disalin ke `explorer/example/` dari prototipe (commit `ede93f5` di `~/Workspace/skeleto-lab`) dan dijadikan masukan tes; tes pembaca membandingkan keluarannya dengan hasil yang diharapkan untuk contoh itu.
- [ ] Tidak ada kode atau berkas yang berasal dari scenario-explorer; pembaca tidak membaca `docs/scenarios` atau dokumen lain.

## Out of scope

Perintah `check` (tiket 261201211201 dan 261201211202); tampilan (tiket 261201133005 dan turunannya); alat pembuat id (tiket 261201133006).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] Package name and command names of the explorer (the docs, the checklist and the skill will cite them)? Recommended: package 'skeleto-explorer', one bin 'skeleto-explorer' with subcommands 'check <dir>', 'build <dir> <out>', 'id <dir>'; private (not published) for now.
- Q2 [blocking] How does the root run the explorer's tests, given the board installs with 'npm install' at the root only? Options: (a) npm workspaces in the root package.json (adds a 'workspaces' key to the core's package.json; 'files: [dist]' keeps npm pack clean); (b) root test script calls 'npm --prefix explorer ci && npm --prefix explorer test' (slow, every run installs); (c) owner changes worktree_setup in settings.yml to install both. Recommended: (a).
- Q3 [blocking] The prototype is plain .mjs with Indonesian messages and no tests. For explorer/: TypeScript strict under CLAUDE.md section 7, or stay .mjs? And which language for 'check' messages and for viewer labels? Recommended: TypeScript with the core's style rules; 'check' messages in English (section 7); viewer labels in Indonesian as in the prototype, since titles come from the code anyway.
- Q4 [blocking] The explorer must read markers by the same rules as the core (4.1), but readDecorators is not public API. Options: (a) explorer has its own reader, plus a test that compares it with the core's on the example; (b) explorer imports ../src/decorator.ts; (c) core exports readDecorators (public API change). Recommended: (a), the core stays unchanged as decided.
- Q5 [blocking] Where does the library example live and must it start? Options: (a) copied from skeleto-lab (commit ede93f5) to explorer/example/, read only, never started (it has no gateway implementations for Skeleto to bind); (b) made a runnable Skeleto app now. Recommended: (a); making it runnable belongs to the transition-test ticket 261201203301, which needs it.
- Q6 [blocking] Which findings are errors (non-zero exit) and which warnings? Proposed: errors for everything in the Done-when lines except these warnings: field without title, value type or value without title, actor used by one use case only, a use case writing a transition on a derived state, a member not in any phase. Confirm or correct.
- Q7 [blocking] Title limit: TEMUAN says 'about 40 characters'. Exact rule? Recommended: more than 40 characters is an error, counted after trimming.
- Q8 [blocking] TEMUAN item 4 names orphan AND dead-end states; the ticket only says 'never reached'. Report a state nothing leaves? Options: no / warning / error. Recommended: no, a final state is a legitimate dead end; only unreachable states are reported.
- Q9 [blocking] Confirm the full list of known keys, anything else being an error: @UseCase actor, transitions[state, from, to, main, when]; @Gateway system; @Entity invariants; @State entity, timed[from, to, when], phases[title, members], derivedFrom{state, map}; @Ref entity. This is exactly what the library example uses.
- Q10 [blocking] Which files does the explorer read? Recommended: the directory given (default src) with the core's DEFAULT_EXCLUDE, no option to change it yet.

## Decisions
- Lane standard: new package whose reader output is the shape every later explorer ticket stands on; proposed split into reader+package, then two check tickets
