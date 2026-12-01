---
type: task
priority: low
lane: standard
labels: []
blocked_by: [261201133003]
related: []
touches: []
created: 2026-12-01 20:33
---

## Background

Keputusan pemilik (2026-12-01): backend dan frontend berbagi tipe Request/Response use case. Tipe tetap di berkas use case backend dan frontend mengimpornya dengan `import type`, hanya tipe murni yang tidak menarik entity atau gateway; repository frontend (dummy lalu API) mengikuti satu metode satu use case (TEMUAN.md bagian 21, butir 11). Belum ada yang menjaganya, dan menjaganya butuh tahu letak frontend, padahal explorer tidak boleh memerlukan konfigurasi dari aplikasi.

## Request

Rancang penjaga aturan contract type tanpa konfigurasi tambahan, mis. dengan membaca semua berkas `.ts` yang mengimpor berkas use case dan memeriksa bahwa impornya `import type` dan tipenya tidak mengimpor entity atau gateway secara transitif. Ajukan ke pemilik, lalu bangun.

## Done when

- [ ] Pemilik menyetujui cara menemukan frontend tanpa konfigurasi (atau menyatakan satu kunci konfigurasi yang sah).
- [ ] `check` melaporkan impor nilai (bukan `import type`) dari berkas use case, dan tipe Request/Response yang menarik entity atau gateway, dengan menyebut berkas dan barisnya.
- [ ] Terbukti pada contoh perpustakaan dengan satu frontend kecil dan pada salinan yang sengaja dirusak.
- [ ] Aturannya tertulis di `docs/` dan `REVIEW_CHECKLIST.md` (tiket 261201133002).

## Out of scope

Repository dummy dan alat membuatnya; penerapan pada nukitu.
