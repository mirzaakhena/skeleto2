---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261201211204]
related: []
touches: []
created: 2026-12-01 20:41
---

## Background

Diusulkan sebagai tampilan tambahan untuk viewer baru (2026-12-01), dengan tujuan memperlihatkan kompleksitas backend dalam bentuk yang mudah dipahami, dibaca dari kode saja tanpa dokumen terpisah. Bentuk tampilan di prototipe `~/Workspace/skeleto-lab/viewer` (kabel `wires.mjs`, menu di bilah atas, satu item sekali tampil, geser dan zoom) menjadi acuannya. Pemilik belum memutuskan tiket ini dikerjakan atau dibatalkan; keputusannya belakangan. Pemilik ingin memperlihatkan kompleksitas backend; belum ada tampilan yang membandingkan use case dari sisi kerumitan.

## Request

Halaman berisi satu batang per use case, diurutkan dari yang terumit: jumlah cabang, perulangan, panggilan gateway, panggilan domain, penolakan, `Assumption` dan `TechDebt` yang terbuka. Skor gabungan dan rumusnya ditulis di halaman. Klik batang membuka sequence-nya.

## Done when

- [ ] Tiap angka dihitung dari alur yang dibaca pembaca, dan rumus skornya tertulis di halaman sehingga bisa dipertanyakan.
- [ ] Dapat disaring menurut aktor dan entity, dan diurutkan menurut tiap kolom.
- [ ] Use case yang melebihi ambang yang dapat diatur di halaman (bukan berkas konfigurasi) ditandai.
- [ ] Dibaca dari kode saja, tanpa konfigurasi atau dokumen dari aplikasi, dan ditautkan dari bilah navigasi.
- [ ] Dites terhadap data yang dihasilkan pembaca pada contoh perpustakaan dan satu contoh kecil kedua.
- [ ] Mendukung terang dan gelap serta layar sempit.

## Out of scope

Riwayat perubahan (git) atau metrik kode di luar alur use case.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] The complexity score needs a formula before work starts. Recommended: plain sum, weight 1 each, of branches, loops, gateway calls, domain calls, throws, open Assumption and TechDebt; default threshold 15. Confirm or give weights.
  → Agreed (owner, 2026-12-02): the complexity score is a plain sum, weight 1 each, of branches (if, switch), loops, gateway calls, domain calls, throws, open Assumption and TechDebt; default threshold 15 marks a use case complex. Start simple; weights can change later in one place. (owner, 2026-12-02)
