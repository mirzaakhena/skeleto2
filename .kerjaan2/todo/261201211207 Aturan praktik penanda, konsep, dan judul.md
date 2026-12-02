---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133002, 261201133003, 261201211201, 261201211202]
related: [261201133002, 261201211206]
touches: [docs/, REVIEW_CHECKLIST.md, test/readme.test.ts]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133002 (celah, keputusan, asumsi, id), 261201211206 (proses pengembangan, mockup, arsip draft), 261201211207 (penanda, konsep, judul). Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21): kode menjadi satu-satunya sumber kebenaran, dokumen yang mengulang isi kode dibuang, dan proses pengembangan berjalan lewat mockup. Dokumen praktik di `docs/` dan `REVIEW_CHECKLIST.md` masih memuat aturan lama.

## Request

Setelah 261201133002 menulis teks aturan penanda dan konsep (satu use case satu aktor, use case tidak memanggil use case, penanda JSON, `@Entity`, `@State`, `@Ref`, judul, tipe nilai bernama, aktor, `derivedFrom`, `// Step:`), tiket ini melengkapinya: menambah contoh kutipan dari contoh perpustakaan di `explorer/example/` (menunggu tiket 261201133003) dan menaikkan setiap baris yang bisa dijaga mesin dari Reviewer ke Mesin dengan menunjuk pemeriksaan `check` (261201211201 dan 261201211202). Jangan menulis ulang teks aturan; ubah yang sudah ditulis.

## Done when

- [ ] Contoh `@Entity`, `@State`, `@Ref`, `Step`, dan penanda komentar di dokumen praktik berupa kutipan dari `explorer/example/` yang dicek tes `test/readme.test.ts` (sumbernya dikenalkan ke tes).
- [ ] Setiap aturan penanda dan konsep yang bisa dijaga mesin menunjuk pemeriksaan di tiket explorer dan bertingkat Mesin; yang tidak bisa dijaga mesin tetap aturan reviewer.
- [ ] Aturan gabungan nilai literal pada field harus diberi nama, `Step` harus tepat di atas pernyataannya, dan keadaan turunan tidak ditulis ulang oleh use case ada di checklist dan menunjuk pemeriksaannya.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Teks aturan utang, id, penanda, dan konsep (261201133002); aturan proses pengembangan (261201211206).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Narrowed to examples + Mesin pointers; waits for 133002 (rule text), 133003 (example) and the check tickets
- All blockers landed (133002, 133003, 211201, 211202): ready, goes first; examples must be excerpts of explorer/example, as the owner answered on 133002 Q2
