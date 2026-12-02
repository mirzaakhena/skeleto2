---
type: feature
priority: low
lane: standard
labels: []
blocked_by: []
related: [261201204101]
touches: [docs/konsep, explorer/src/check]
created: 2026-12-02 15:43
---

## Background

Disetujui pemilik sebagai usulan (2026-12-02), `TEMUAN.md` temuan 22. Command dan query sudah ada di aturan (UC-7, UC-16: use case penulis ditandai `@Transaction`, query tidak), tetapi tidak ada yang memeriksanya: UC-16 menyerahkannya ke reviewer karena Skeleto tidak membaca kontrak gateway. Kunci `kind` di data `@Gateway` membuat pemeriksaannya bisa dikerjakan mesin.

## Request

- Kunci `kind` di data `@Gateway` dengan tiga nilai: `read` (tidak mengubah apa pun), `write` (mengubah data di dalam transaksi: Insert, Save, Lock), `effect` (mengubah sesuatu di luar transaksi: kirim email, terbitkan event, tagih pembayaran; setelah commit atau lewat outbox, GW-9). Ke mana gateway pergi tetap `system` (GW-16); cara mencapainya (HTTP, layanan lain) bukan jenis.
- Tulis aturannya di `docs/konsep/gateway.md` (dekat GW-15 dan GW-16) dan `docs/konsep/use-case.md` (UC-7, UC-16), dan baris checklist-nya.
- `check` explorer menolak use case tanpa `@Transaction` yang bergantung pada gateway `write` atau `effect`, dan nilai `kind` yang tidak dikenal. Inti `src/` tidak berubah (CLAUDE.md 4.4).

## Done when

- [ ] Aturan `kind` tertulis di `docs/konsep/gateway.md`, UC-7 dan UC-16 menyebut pemeriksaan mesinnya, dan `REVIEW_CHECKLIST.md` diperbarui.
- [ ] `check` melaporkan use case tanpa `@Transaction` yang bergantung pada gateway `write` atau `effect`, menyebut use case dan gateway-nya; tes untuk keduanya dan untuk `kind` yang tidak dikenal.
- [ ] Belum diputuskan pemilik: apakah `kind` wajib untuk setiap gateway atau boleh kosong (dan apa artinya kalau kosong).
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Penanda lintas-use-case lain (otorisasi, idempotensi, percobaan ulang, dan seterusnya, temuan 15). Penggambarannya di peta komponen (tiket 261201204101).
