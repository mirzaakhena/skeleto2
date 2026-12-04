---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261204104801]
related: [261204091905, 261201204107, 261204092302]
touches: [packages/explorer/src, packages/explorer/package.json, packages/explorer/test, packages/explorer/README.md, skills/skeleto/SKILL.md]
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik ingin melihat apa yang sedang dites dan sudah sampai mana: viewer terpisah dari viewer statis (entity, use case, state), hanya terbuka selama tes berjalan. Usulan sumber event yang disepakati: reporter khusus node:test (mulai, lulus, gagal, durasi) tanpa menambah apa pun ke kode tes, ditambah event bermakna bisnis dari helper tes skeleto (`assertTransition`, `assertCombination`), misalnya "Contract: Searching ke Accepted terbukti". Pengirim menyebut ini butir paling besar.

## Request

Selama tes berjalan, pemilik bisa membuka viewer langsung yang menampilkan tes yang sedang berjalan, yang lulus dan gagal, durasinya, dan transisi bisnis yang terbukti, tanpa mengubah kode tes.

## Done when

- [ ] Reporter tes menghasilkan event mulai, lulus, gagal, dan durasi tanpa perubahan pada kode tes.
- [ ] Viewer hanya terbuka selama tes berjalan dan terpisah dari viewer statis.
- [ ] Dites pada contoh aplikasi.
- [ ] (owner) Pemilik menjalankan tes contoh aplikasi dan menyatakan kemajuan tes terbaca langsung.

## Out of scope

Menyimpan riwayat jalannya tes; event bermakna bisnis dari helper transisi dan kombinasi (dipisah ke 261204092302).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] How is the live viewer opened and closed? Recommended: the reporter starts a local HTTP server on 127.0.0.1 when the run starts, on a free port (override with an environment variable, e.g. SKELETO_LIVE_PORT), prints the URL once, pushes events to the page as they happen, and stops when the run ends; the page then keeps showing the final state but no longer updates. No browser is opened automatically (agents run tests headless). Alternative: open the browser automatically.
- Q2 [blocking] How is it switched on, and does the normal terminal output stay? Recommended: opt-in by the test command only, e.g. 'tsx --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=skeleto-explorer/reporter --test-reporter-destination=stdout test/**/*.test.ts', with the reporter exported from the skeleto-explorer package; the usual spec output stays. Test files are not changed. Alternative: always on whenever skeleto-explorer is installed.

## Assumptions
- A1 [unseen] The live viewer is one self-contained page served by the reporter, using the shared style module for light and dark and narrow screens, and it is not linked from or built into the static viewer.
  Why: The ticket says separate from the static viewer; the static pages share view/style.ts
  If wrong: Merge the pages

## Decisions
- Lane standard: test reporter and a local live server; no data that cannot be recovered
- No blocker, but queued last of the feature tickets (sender: largest, least felt)
