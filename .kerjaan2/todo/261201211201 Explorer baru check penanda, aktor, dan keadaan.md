---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133003]
related: [261201211202]
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133003 (paket dan pembaca), 261201211201 (check penanda, aktor, keadaan), 261201211202 (check judul, tipe nilai, id, rujukan, Step, antrean). Pertanyaan yang tercatat pada tiket ini berlaku untuk ketiganya. Pemilik (2026-12-01) meninggalkan scenario-explorer: viewer baru dibangun dari awal, memakai prototipe sebagai dasar. Proyek lama tidak dipindahkan, tidak diubah, dan tidak dibaca. Semua yang dibutuhkan viewer dibaca dari kode lewat penanda JSDoc dan komentar, tanpa berkas dokumentasi atau konfigurasi dari aplikasi (TEMUAN.md bagian 21). Tiket pemindahan 261201103901 dibatalkan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Dikonfirmasi pemilik (2026-12-01): paket baru ini hidup di folder `explorer/` di repo ini (satu repo, dua paket, inti tidak berubah).

## Request

Perintah `check` memeriksa penanda JSON, aktor, dan `@State`, dengan satu berkas per kelompok pemeriksaan supaya tidak bertabrakan dengan tiket 261201211202, dan melaporkan semua temuan sekaligus.

## Done when

- [ ] `check` melaporkan sebagai kesalahan: kunci penanda yang tidak dikenal (termasuk sisa `readTypeArguments`; kunci yang dikenal hanya `UseCase` actor dan transitions[state, from, to, main, when]; `Gateway` system; `Entity` invariants; `State` entity, timed[from, to, when], phases[title, members], derivedFrom{state, map}; `Ref` entity), use case tanpa `actor` atau dengan `actor` bukan satu teks, dan satu nama aktor yang ditulis dengan beberapa ejaan (beda huruf besar-kecil atau spasi).
- [ ] `check` melaporkan sebagai kesalahan pada `@State`: entity yang tidak ada, fase tanpa judul atau dengan anggota yang tidak ada atau ganda, `derivedFrom` yang pemetaannya menunjuk anggota yang tidak ada, anggota sumber yang belum dipetakan, atau keadaan sumber yang tidak ada, transisi yang menyebut keadaan yang tidak ada, dan keadaan yang tidak pernah dicapai. Keadaan yang tidak ditinggalkan apa pun tidak dilaporkan (jalan buntu sah).
- [ ] `check` melaporkan sebagai peringatan (tiga dari enam peringatan yang ditetapkan pemilik 2026-12-02; tiga lainnya di 261201211202): aktor yang hanya dipakai satu use case (hanya bila ada lebih dari satu aktor), use case yang menulis transisi pada keadaan turunan, dan anggota keadaan yang tidak masuk fase mana pun.
- [ ] Setiap pemeriksaan di atas punya tes yang menyebut fungsi, entity, atau tipe yang bermasalah, dan hasil pada contoh perpustakaan adalah nol kesalahan.
- [ ] `check` keluar dengan status bukan nol bila ada kesalahan; peringatan tidak mengubah status keluar. Pemeriksaannya ada di berkas sendiri per kelompok, terpisah dari tiket 261201211202, dan kerangka perintah `check` yang dipakai bersama tidak ditulis ulang bila sudah ada.

## Out of scope

Pemeriksaan judul, tipe nilai, id, rujukan, dan `Step` (tiket 261201211202).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Done-when aligned with the owner's check rules: three of the six warnings here, unreachable-only states, key list; runs beside 133006
