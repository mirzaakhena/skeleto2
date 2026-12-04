---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261204091902, 261204091904]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik memutuskan bahwa notifikasi sebagian ada di Core, tetapi ditandai TechDebt dulu. Selama menulis kode, agent harus tahu bahwa nanti perlu memanggil notifikasi. Usulan bentuk yang disepakati: use case memanggil gateway `kind` "effect" (misalnya `PublishContractEvent`) sejak awal, implementasi pertamanya kosong dan bertanda TechDebt. Ini memudahkan evolusi ke arsitektur event-driven bila nanti diputuskan: implementasi gateway diganti outbox atau broker, ditambah controller pendengar (consumer) yang memanggil use case notifikasi; use case-nya tidak berubah.

## Request

Aturan dan skill menetapkan bahwa use case yang kelak memicu notifikasi memanggil gateway effect sejak awal, dengan implementasi pertama kosong bertanda utang, sehingga beralih ke event-driven kelak tidak mengubah use case.

## Done when

- [ ] (owner) Kalimat aturan tentang notifikasi lewat gateway effect bertanda utang disetujui pemilik.
- [ ] Aturannya tertulis di dokumen konsep gateway atau use case, dengan contoh, dan menjelaskan jalur evolusinya ke outbox atau broker.
- [ ] Skill `skeleto` dan agent modeler mengetahuinya: kerangka use case yang memicu notifikasi sudah memanggil gateway effect-nya.
- [ ] Keputusan tercatat di TEMUAN.md; versi plugin dinaikkan.

## Out of scope

Memilih broker atau outbox; membangun controller pendengar.
