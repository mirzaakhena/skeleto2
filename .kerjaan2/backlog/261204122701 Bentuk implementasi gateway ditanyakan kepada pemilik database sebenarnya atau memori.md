---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261204091904, 261204091908]
touches: []
created: 2026-12-04 12:27
---

## Background

Aturan DEV-23 (keputusan pemilik, 2026-12-04, tiket 261204091904) menyalin data contoh prototipe menjadi seed **gateway memori**, dan GW-14 membolehkan gateway dummy di memori selama pengembangan. Saat menyetujui kalimat DEV-22 dan DEV-23, pemilik menambahkan (2026-12-04): "Saya juga ingin, bentuk implementasi pada gateway bisa ditanyakan kepada user. Bisa jadi user langsung ingin implementasi dengan database sebenarnya atau bisa juga memory database." Sekarang aturan dan skill menganggap gateway memori sebagai satu-satunya jalan awal.

## Request

Sebelum gateway sebuah entity dibangun, agent menanyakan kepada pemilik bentuk implementasinya: database sebenarnya atau memori. Jawabannya menentukan apa yang dibangun, dan seed dari prototipe tetap dipakai pada bentuk apa pun.

## Done when

- [ ] (owner) Kalimat aturan baru disetujui pemilik: kapan pertanyaan itu diajukan (sekali per aplikasi, per area, atau per entity), dan apa yang dibangun untuk setiap jawaban.
- [ ] Aturan tertulis di dokumen praktik bersama DEV-23 dan GW-14, termasuk bagaimana seed dari prototipe dipakai bila jawabannya database sebenarnya.
- [ ] Skill `skeleto` menanyakan bentuk itu kepada pemilik sebelum membangun gateway, dan tidak menganggap memori sebagai satu-satunya pilihan.
- [ ] Keputusan tercatat di TEMUAN.md.

## Out of scope

Memilih teknologi database tertentu; membangun gateway database.
