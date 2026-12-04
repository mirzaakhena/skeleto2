---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261204091901, 261204091904, 261204104801]
related: [261204091904, 261201204107, 261204091901]
touches: [packages/explorer/src/view, packages/explorer/src/build.ts, packages/explorer/src/result.ts, packages/explorer/src/complexity.ts, packages/explorer/test/build.test.ts, packages/explorer/README.md]
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik ingin memantau rencana dan kemajuan dari viewer: halaman baru di viewer statis yang memuat semua use case diurutkan menurut fase pengerjaan (Core query, Core command, Supporting query, Supporting command, Generic; urutan di dalam fase menurut aturan urutan pengerjaan, bukan skor kompleksitas), dengan status Planned, dibangun, dan transisinya terbukti oleh tes. Dihitung dari kode setiap build, tidak ditulis tangan. Tiket 261201204107 (cakupan transisi yang sudah dan belum diuji) membahas sumber status tes yang sama.

## Request

Viewer statis punya halaman rencana dan kemajuan: semua use case menurut urutan fase, dengan status direncanakan, dibangun, dan transisi terbukti tes, dihitung dari kode setiap build.

## Done when

- [ ] Halaman menampilkan semua use case dalam urutan fase dan urutan di dalam fase, sesuai aturan urutan pengerjaan.
- [ ] Setiap use case menampilkan status direncanakan, dibangun, atau transisinya terbukti tes, dihitung dari kode dan hasil tes tanpa konfigurasi.
- [ ] Ringkasan jumlah per fase dan per status terlihat di atas.
- [ ] Ditautkan dari bilah navigasi; mendukung terang dan gelap serta layar sempit.
- [ ] Dites pada contoh aplikasi.
- [ ] (owner) Pemilik mencoba halamannya pada kerangka Nukitu dan menyatakan kemajuannya terbaca.

## Out of scope

Viewer tes yang berjalan langsung (tiket terpisah).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] What status does a use case with no transitions in its marker (most queries) reach? whyUnproven would call it 'no transition test has run' forever. Options: (a) three statuses Planned (body is the UTG-5 skeleton), Built, Proven; a use case with no transitions stops at Built and is shown 'nothing to prove' and counted as done; (b) a fourth status 'Built, no transitions'; (c) it counts as Proven once Built. Recommended: (a).
  → saya setuju (use case tanpa transitions dianggap selesai bila sudah dibangun dan punya berkas tes pasangannya di test/; tampil 'Dibangun dan dites, tidak ada transisi yang perlu dibuktikan'; ini menambah ketergantungan pada tiket 03) (owner, 2026-12-04)
- Q2 [answered] Where does a use case go whose area has no area file or no valid class (261204091901)? Recommended: a last phase 'Unclassified' with a warning line at the top of the page naming the areas, so nothing disappears from the plan. Alternative: leave it off the page.
  → saya setuju (fase terakhir 'Belum diklasifikasi' setelah Generic, dengan peringatan di atas halaman yang menyebut areanya) (owner, 2026-12-04)
- Q3 [answered] Is a failing transition test its own status? Recommended: yes, 'Failing' shown in red between Built and Proven, using whyUnproven's reason (failed case, marker changed since the test ran, transition not covered), so the owner sees regressions. Alternative: just 'not proven' with the reason as a tooltip.
  → setuju (status 'Gagal' merah di antara Dibangun dan Terbukti, dengan alasannya) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] Proven is computed exactly as the Queue computes it today: readResults(resultsDir(root)) and whyUnproven in explorer/src/result.ts; no new test-status source. 261201204107 (per-transition coverage on the state map) reads the same files and neither ticket waits for the other.
  Why: The source already exists from 261201203301; reusing it keeps one meaning of 'proven'
  If wrong: Change result.ts in one place
- A2 [unseen] The page is 'plan.html', a top-bar item named 'Plan', built with the shared page and style modules (light and dark, narrow screens), and its phase and ease order calls one function that implements the rule of 261204091904 as written after the owner's answers.
  Why: Existing views follow this pattern (view/page.ts, view/style.ts)
  If wrong: Rename the page

## Decisions
- Lane standard: new static viewer page computed from code and test results
- Waits for 261204091901 (reads area classification from area files) and 261204091904 (the phase order rule it displays). Test status comes from the existing .skeleto/transitions results (explorer/src/result.ts, whyUnproven), the same source 261201204107 and 261204092302 read; no second source
