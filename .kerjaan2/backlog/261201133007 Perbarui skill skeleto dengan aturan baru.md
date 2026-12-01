---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133002, 261201133003]
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Aturan praktik berubah (tiket 261201133002) dan sebagian ditegakkan mesin di explorer. Pemilik: bagian yang bisa mekanis ditegakkan mekanis, sisanya dalam skill standar Skeleto (TEMUAN.md bagian 21, butir 14).

## Request

Skill `skeleto` diperbarui supaya sesi AI yang membangun aplikasi mengikuti aturan baru: urutan wawancara sampai mockup dan kerangka, penanda JSON, `@Entity`/`@State`/`@Ref`, judul baris pertama, celah dan keputusan di kode, id dari alat, serta kapan menjalankan `check`; juga `@State` (fase, waktu, `derivedFrom`), tipe nilai bernama, aktor sebagai nama yang dibaca manusia, dan `// Step:` di dalam use case. Skill hanya memuat yang tidak bisa dijaga mesin.

## Done when

- [ ] Sesi AI yang memakai skill menulis penanda dan komentar dalam bentuk baru tanpa diarahkan lagi.
- [ ] Skill tidak mengulang aturan yang sudah dijaga `check`; ia menyebut perintahnya.
- [ ] Skill ada di `skills/` di samping lokasi skill yang sudah ada dan dirujuk dari README.
- [ ] Isi skill tidak bertentangan dengan `docs/` dan checklist.

## Out of scope

Skill Scenario Explorer (tidak ada).
