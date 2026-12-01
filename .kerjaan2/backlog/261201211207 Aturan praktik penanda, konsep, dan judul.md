---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133001, 261201133003]
related: []
touches: [docs/, REVIEW_CHECKLIST.md, test/readme.test.ts]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133002 (celah, keputusan, asumsi, id), 261201211206 (proses pengembangan, mockup, arsip draft), 261201211207 (penanda, konsep, judul). Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21): kode menjadi satu-satunya sumber kebenaran, dokumen yang mengulang isi kode dibuang, dan proses pengembangan berjalan lewat mockup. Dokumen praktik di `docs/` dan `REVIEW_CHECKLIST.md` masih memuat aturan lama.

## Request

Perbarui aturan penanda dan konsep: satu use case satu aktor (termasuk `anyone`), use case tidak memanggil use case, penanda JSON di `@UseCase` dan `@Gateway`, `@Entity`, `@State` (fase, waktu, `derivedFrom`), `@Ref`, judul dari baris pertama JSDoc, tipe nilai bernama, aktor sebagai nama yang dibaca manusia, dan komentar `// Step:`. Contoh di dokumen berasal dari contoh perpustakaan di `explorer/example/` (menunggu tiket 261201133003).

## Done when

- [ ] Aturan satu use case satu aktor dan aturan use case tidak memanggil use case (logika bersama lewat fungsi biasa atau gateway) tertulis jelas, termasuk aktor `anyone`.
- [ ] Setiap aturan baru di atas yang bisa dijaga mesin menunjuk pemeriksaan di tiket explorer (261201133003) dan bukan hanya aturan reviewer; yang tidak bisa dijaga mesin ditulis sebagai aturan reviewer.
- [ ] Aturan baru memuat: gabungan nilai literal pada field harus diberi nama, `Step` harus tepat di atas pernyataannya, dan keadaan turunan tidak ditulis ulang oleh use case.

## Out of scope

Aturan utang dan id (261201133002) dan aturan proses pengembangan (261201211206).
