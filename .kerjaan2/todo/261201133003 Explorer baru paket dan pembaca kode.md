---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: []
touches: [explorer/, package.json, package-lock.json]
created: 2026-12-01 13:30
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133003 (paket dan pembaca), 261201211201 (check penanda, aktor, keadaan), 261201211202 (check judul, tipe nilai, id, rujukan, Step, antrean). Pertanyaan yang tercatat pada tiket ini berlaku untuk ketiganya. Pemilik (2026-12-01) meninggalkan scenario-explorer: viewer baru dibangun dari awal, memakai prototipe sebagai dasar. Proyek lama tidak dipindahkan, tidak diubah, dan tidak dibaca. Semua yang dibutuhkan viewer dibaca dari kode lewat penanda JSDoc dan komentar, tanpa berkas dokumentasi atau konfigurasi dari aplikasi (TEMUAN.md bagian 21). Tiket pemindahan 261201103901 dibatalkan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Dikonfirmasi pemilik (2026-12-01): paket baru ini hidup di folder `explorer/` di repo ini (satu repo, dua paket, inti tidak berubah).

## Request

Paket `explorer/` dengan pembaca kode, perintah yang mencetak apa yang dibaca, dan contoh perpustakaan disalin sebagai masukan tes. Pembaca (satu-satunya yang mengimpor ts-morph) mengubah kode aplikasi menjadi data biasa. Pemeriksaan (`check`) dikerjakan tiket 261201211201 dan 261201211202.

## Done when

- [ ] `explorer/` adalah paket `skeleto-explorer` (privat) dengan `package.json`, tes, dan bin `skeleto-explorer` bersubperintah (`check <dir>`, `build <dir> <out>`, `id <dir>` hanya dikenali; isinya dikerjakan tiket lain), ditulis dalam TypeScript strict menurut gaya CLAUDE.md bagian 7; semua teks keluaran dan label berbahasa Inggris.
- [ ] Akar memakai npm workspaces (kunci `workspaces` di `package.json` akar); `npm install` di akar memasang keduanya, `npm test` di akar menjalankan tes inti dan tes `explorer/`; `npm pack` inti tidak memuat `explorer/`; inti tidak mendapat dependensi baru.
- [ ] Pembaca penanda memakai `../src/decorator.ts` (tanpa pembaca kedua, tanpa mengubah API publik inti); tes explorer ikut dijalankan bila `src/decorator.ts` berubah (lewat `npm test` akar), dan build explorer bisa menyertakannya.
- [ ] Pembaca membaca direktori yang diberikan (bawaan `src`) dengan `DEFAULT_EXCLUDE` inti, tanpa opsi untuk mengubahnya, dan menghasilkan, tanpa konfigurasi dari aplikasi: use case (aktor, transisi, judul, alur), gateway (sistem luar), entity (field, tipe, relasi `@Ref`, aturan), tipe keadaan (anggota, fase, waktu, turunan), tipe nilai bernama, fungsi domain, dan penanda komentar (`TechDebt`, `Decision`, `Assumption`, `Recommendation`, `Step`).
- [ ] Ada perintah yang mencetak apa yang dibaca dari sebuah direktori (use case, gateway, entity, keadaan, tipe nilai, fungsi domain, penanda komentar) sebagai teks atau JSON, tanpa melaporkan temuan apa pun (kunci tak dikenal dibaca apa adanya, tidak ditolak).
- [ ] Contoh perpustakaan disalin ke `explorer/example/` dari prototipe (commit `ede93f5` di `~/Workspace/skeleto-lab`), hanya dibaca dan tidak pernah dinyalakan, dan dijadikan masukan tes; tes pembaca membandingkan keluarannya dengan hasil yang diharapkan untuk contoh itu.
- [ ] Aturan pemeriksaan yang ditetapkan pemilik (2026-12-02) dicatat di dokumen pembaca untuk dipakai tiket `check` (211201, 211202), tanpa diimplementasikan di sini: yang diperiksa semuanya kesalahan (keluar tidak nol) kecuali enam peringatan (field tanpa judul; tipe nilai atau nilai tanpa judul; judul lebih dari 40 karakter setelah di-trim; aktor yang hanya dipakai satu use case; use case yang menulis transisi pada keadaan turunan; anggota yang tidak masuk fase mana pun); keadaan yang tidak ditinggalkan apa pun tidak dilaporkan, hanya yang tidak pernah tercapai; kunci dikenal: UseCase actor, transitions[state, from, to, main, when]; Gateway system; Entity invariants; State entity, timed[from, to, when], phases[title, members], derivedFrom{state, map}; Ref entity, kunci lain kesalahan.
- [ ] Tidak ada kode atau berkas yang berasal dari scenario-explorer; pembaca tidak membaca `docs/scenarios` atau dokumen lain.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus di akar (typecheck dan build mencakup `explorer/`).

## Out of scope

Perintah `check` (tiket 261201211201 dan 261201211202); tampilan (tiket 261201133005 dan turunannya); alat pembuat id (tiket 261201133006).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] Package name and command names of the explorer (the docs, the checklist and the skill will cite them)? Recommended: package 'skeleto-explorer', one bin 'skeleto-explorer' with subcommands 'check <dir>', 'build <dir> <out>', 'id <dir>'; private (not published) for now.
  → Agreed (owner, 2026-12-01): package 'skeleto-explorer' in explorer/, one bin 'skeleto-explorer' with subcommands 'check <dir>', 'build <dir> <out>', 'id <dir>'; private (not published) for now. (owner, 2026-12-01)
- Q2 [answered] How does the root run the explorer's tests, given the board installs with 'npm install' at the root only? Options: (a) npm workspaces in the root package.json (adds a 'workspaces' key to the core's package.json; 'files: [dist]' keeps npm pack clean); (b) root test script calls 'npm --prefix explorer ci && npm --prefix explorer test' (slow, every run installs); (c) owner changes worktree_setup in settings.yml to install both. Recommended: (a).
  → Option (a) (owner, 2026-12-01): npm workspaces in the root package.json; 'files: [dist]' keeps the core's npm pack clean. (owner, 2026-12-01)
- Q3 [answered] The prototype is plain .mjs with Indonesian messages and no tests. For explorer/: TypeScript strict under CLAUDE.md section 7, or stay .mjs? And which language for 'check' messages and for viewer labels? Recommended: TypeScript with the core's style rules; 'check' messages in English (section 7); viewer labels in Indonesian as in the prototype, since titles come from the code anyway.
  → TypeScript strict under CLAUDE.md section 7 (owner, 2026-12-01). Language: everything is English by default, including 'check' messages AND viewer labels; Indonesian only when a user asks for it. This overrides the recommendation of Indonesian viewer labels. No language option is added now; how a user asks for Indonesian is not decided. (owner, 2026-12-01)
- Q4 [answered] The explorer must read markers by the same rules as the core (4.1), but readDecorators is not public API. Options: (a) explorer has its own reader, plus a test that compares it with the core's on the example; (b) explorer imports ../src/decorator.ts; (c) core exports readDecorators (public API change). Recommended: (a), the core stays unchanged as decided.
  → Option (b) (owner, 2026-12-01): the explorer imports ../src/decorator.ts directly; one reader, no public API change. Consequences for the worker: explorer depends on a core internal file (its build must be able to include it, and a change in decorator.ts must run the explorer tests too); this matters again if the explorer is ever published. (owner, 2026-12-01)
- Q5 [answered] Where does the library example live and must it start? Options: (a) copied from skeleto-lab (commit ede93f5) to explorer/example/, read only, never started (it has no gateway implementations for Skeleto to bind); (b) made a runnable Skeleto app now. Recommended: (a); making it runnable belongs to the transition-test ticket 261201203301, which needs it.
  → Option (a) (owner, 2026-12-01): copy the library example from skeleto-lab (commit ede93f5) to explorer/example/, read only, never started. Making it runnable belongs to ticket 261201203301. (owner, 2026-12-01)
- Q6 [answered] Which findings are errors (non-zero exit) and which warnings? Proposed: errors for everything in the Done-when lines except these warnings: field without title, value type or value without title, actor used by one use case only, a use case writing a transition on a derived state, a member not in any phase. Confirm or correct.
  → Agreed (owner, 2026-12-02): errors for everything in the Done-when lines except these warnings: field without title; value type or value without title; actor used by one use case only; a use case writing a transition on a derived state; a member not in any phase. (owner, 2026-12-02)
- Q7 [answered] Title limit: TEMUAN says 'about 40 characters'. Exact rule? Recommended: more than 40 characters is an error, counted after trimming.
  → Agreed (owner, 2026-12-02): a title of more than 40 characters, counted after trimming, is an error; exactly 40 is valid. (owner, 2026-12-02)
  → CHANGED (owner, 2026-12-02), replaces the earlier 'error' answer: a title of more than 40 characters, counted after trimming, is only a WARNING, not an error ('it is still a measurement'); exactly 40 or fewer is fine. Add it to the warning list of Q6. (owner, 2026-12-02)
- Q8 [answered] TEMUAN item 4 names orphan AND dead-end states; the ticket only says 'never reached'. Report a state nothing leaves? Options: no / warning / error. Recommended: no, a final state is a legitimate dead end; only unreachable states are reported.
  → Not reported (owner, 2026-12-02): a state nothing leaves is a legitimate dead end; only states never reached are reported. (owner, 2026-12-02)
- Q9 [answered] Confirm the full list of known keys, anything else being an error: @UseCase actor, transitions[state, from, to, main, when]; @Gateway system; @Entity invariants; @State entity, timed[from, to, when], phases[title, members], derivedFrom{state, map}; @Ref entity. This is exactly what the library example uses.
  → Agreed (owner, 2026-12-02): the key list as proposed (UseCase actor, transitions[state, from, to, main, when]; Gateway system; Entity invariants; State entity, timed[from, to, when], phases[title, members], derivedFrom{state, map}; Ref entity); anything else is an error. Comment markers (TechDebt, Decision, Assumption, Recommendation, Step) are not JSON keys and are covered by 133003, 211202, 211204, 211207. (owner, 2026-12-02)
- Q10 [answered] Which files does the explorer read? Recommended: the directory given (default src) with the core's DEFAULT_EXCLUDE, no option to change it yet.
  → Agreed (owner, 2026-12-01): the explorer reads the directory given (default src) with the core's DEFAULT_EXCLUDE; no option to change it for now. (owner, 2026-12-01)

## Decisions
- Lane standard: new package whose reader output is the shape every later explorer ticket stands on; proposed split into reader+package, then two check tickets
- Q6-Q9 (check details) do not block this ticket: it only reads and prints, no findings; check ships in 211201/211202 (wave 3), which must have Q6-Q9 answered first
- Owner rules for check (six warnings, dead-end not reported, key list) recorded as a Done-when line; implemented in 211201/211202
