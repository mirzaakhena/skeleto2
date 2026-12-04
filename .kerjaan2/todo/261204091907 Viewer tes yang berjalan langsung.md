---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261204104801]
related: [261204091905, 261201204107, 261204092302]
touches: [packages/explorer/src, packages/explorer/package.json, packages/explorer/test, packages/explorer/README.md, skills/skeleto/SKILL.md, skills/skeleto/scripts/install.sh]
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik ingin melihat apa yang sedang dites dan sudah sampai mana: viewer terpisah dari viewer statis (entity, use case, state), hanya terbuka selama tes berjalan. Usulan sumber event yang disepakati: reporter khusus node:test (mulai, lulus, gagal, durasi) tanpa menambah apa pun ke kode tes, ditambah event bermakna bisnis dari helper tes skeleto (`assertTransition`, `assertCombination`), misalnya "Contract: Searching ke Accepted terbukti". Pengirim menyebut ini butir paling besar.

## Request

Rancangan tampilan dari pemilik (2026-12-04): kotak-kotak kecil per tes seperti defragment cakram, berwarna menurut status, dikelompokkan, panel rincian di bawah saat kotak diklik, panel khusus tes gagal, realtime lewat SSE, gulir otomatis.

Selama tes berjalan, pemilik bisa membuka viewer langsung yang menampilkan tes yang sedang berjalan, yang lulus dan gagal, durasinya, dan transisi bisnis yang terbukti, tanpa mengubah kode tes.

## Done when

- [ ] Reporter tes menghasilkan event mulai, lulus, gagal, dan durasi tanpa perubahan pada kode tes.
- [ ] Viewer hanya terbuka selama tes berjalan dan terpisah dari viewer statis.
- [ ] `skills/skeleto/scripts/install.sh` menulis skrip `npm test` aplikasi dengan reporter viewer langsung di samping reporter terminal biasa, sehingga viewer menyala setiap kali tes dijalankan; `SKELETO_LIVE=0` mematikannya; `npm test` repo skeleto sendiri tetap tanpa viewer.
- [ ] Halaman menampilkan setiap tes sebagai kotak kecil, dikelompokkan (misalnya per berkas tes), seperti tampilan defragment cakram: abu-abu belum dijalankan, hijau lulus, merah gagal, kuning untuk tes yang dilewati (skip) atau belum diisi (todo); kotak yang sedang berjalan terlihat berbeda (berkedip atau berbingkai).
- [ ] Mengklik sebuah kotak menampilkan rinciannya di panel di bawah kotak-kotak: nama tes yang jelas, kelompoknya, durasi, status, dan pesan kegagalannya bila gagal.
- [ ] Semua tes yang gagal dikumpulkan di satu panel tersendiri.
- [ ] Halaman diperbarui seketika lewat server-sent events (SSE) tanpa dimuat ulang, dan bergulir otomatis mengikuti tes yang sedang berjalan bila jumlahnya banyak.
- [ ] Dites pada contoh aplikasi.
- [ ] (owner) Pemilik menjalankan tes contoh aplikasi dan menyatakan kemajuan tes terbaca langsung.

## Out of scope

Menyimpan riwayat jalannya tes; event bermakna bisnis dari helper transisi dan kombinasi (dipisah ke 261204092302).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] How is the live viewer opened and closed? Recommended: the reporter starts a local HTTP server on 127.0.0.1 when the run starts, on a free port (override with an environment variable, e.g. SKELETO_LIVE_PORT), prints the URL once, pushes events to the page as they happen, and stops when the run ends; the page then keeps showing the final state but no longer updates. No browser is opened automatically (agents run tests headless). Alternative: open the browser automatically.
  → Saya setuju dengan saranmu (server lokal di port kosong, alamat dicetak sekali, halaman diperbarui langsung, server berhenti saat tes selesai, browser tidak dibuka otomatis) (owner, 2026-12-04)
- Q2 [answered] How is it switched on, and does the normal terminal output stay? Recommended: opt-in by the test command only, e.g. 'tsx --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=skeleto-explorer/reporter --test-reporter-destination=stdout test/**/*.test.ts', with the reporter exported from the skeleto-explorer package; the usual spec output stays. Test files are not changed. Alternative: always on whenever skeleto-explorer is installed.
  → By default selalu menyala (b). Warna kuning untuk tes yang dilewati atau belum diisi: setuju. (Viewer menyala setiap kali tes dijalankan selama explorer terpasang, tiap jalannya di port kosong sendiri; tampilan terminal biasa tetap ada; kode tes tidak diubah.) (owner, 2026-12-04)
- Q3 [answered] 'On by default': node:test loads only reporters the test command names, so a package cannot switch itself on. Options: (a) install.sh writes the app's npm test script with the live reporter beside the terminal one; (b) a 'skeleto-explorer test [files...]' command running tsx --test with both, which the skill tells agents to use. Recommended: (a), plus SKELETO_LIVE=0 to switch it off in CI.
  → setuju (a: skrip pemasangan menulis npm test aplikasi dengan reporter viewer di samping tampilan terminal biasa; SKELETO_LIVE=0 mematikannya, misalnya di CI) (owner, 2026-12-04)
- Q4 [answered] Does this repo's own npm test (core and packages) also start the live viewer? Recommended: no; only applications and the example the ticket tests on, so worker and CI runs here stay headless.
  → setuju dengan pilihan kamu untuk 'tidak' (npm test repo skeleto sendiri tidak menyalakan viewer; hanya aplikasi dan contoh yang menguji viewer) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] The live viewer is one self-contained page served by the reporter, using the shared style module for light and dark and narrow screens, and it is not linked from or built into the static viewer.
  Why: The ticket says separate from the static viewer; the static pages share view/style.ts
  If wrong: Merge the pages

## Decisions
- Lane standard: test reporter and a local live server; no data that cannot be recovered
- No blocker, but queued last of the feature tickets (sender: largest, least felt)
- Held in backlog: Q3 (how 'on by default' is switched on) must be answered first; 261204092302 waits for it
- Q4 (live viewer in this repo's own test runs) must be answered too before todo
- Q3 and Q4 answers written into Done when (install.sh wiring, SKELETO_LIVE=0, this repo stays headless)
- 2026-12-04 moved to todo: Owner answered all questions; wave 2 (2026-12-04)
