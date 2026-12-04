---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261204091903]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik terganggu oleh lamanya pengembangan: menunggu tes, memperbaiki tes, dan seluruh tes dijalankan, bukan hanya yang terdampak. Usulan yang disepakati:
- Perintah explorer (misalnya `skeleto-explorer affected <berkas yang berubah>`) yang mencetak berkas tes terdampak dari grafik ketergantungan (dasar halaman Impact).
- Lapis tes: entity dan use case dengan gateway memori selama mengerjakan; seluruh suite dan tes integrasi hanya di gerbang akhir (review atau merge).
- Usulan tambahan: kerangka tes dibangkitkan dari `transitions` di penanda `@UseCase` sebelum kodenya ditulis. (Catatan: generator kode pernah dibatalkan, tiket 261118104605, karena kerangka ditulis LLM; siapa yang menulis kerangka tes ini perlu dipastikan.)

## Request

Selama mengerjakan, agent hanya menjalankan tes yang terdampak perubahan, yang ditentukan mesin dari grafik ketergantungan; seluruh suite dan integrasi hanya di gerbang akhir; kerangka tes untuk transisi use case tersedia sebelum kodenya ditulis.

## Done when

- [ ] Explorer punya perintah yang, dari daftar berkas yang berubah, mencetak berkas tes yang terdampak, dengan tes pada contoh aplikasi.
- [ ] (owner) Kalimat aturan lapis tes (apa yang dijalankan selama mengerjakan dan apa di gerbang akhir) disetujui pemilik.
- [ ] (owner) Pemilik memutuskan siapa yang menulis kerangka tes dari transitions (perintah explorer atau agent), dan keputusannya tertulis.
- [ ] Skill `skeleto` memandu agent memakai perintah itu selama mengerjakan.
- [ ] Keputusan tercatat di TEMUAN.md; versi plugin dinaikkan; typecheck, tes, dan build lulus.

## Out of scope

Viewer tes yang berjalan langsung.
