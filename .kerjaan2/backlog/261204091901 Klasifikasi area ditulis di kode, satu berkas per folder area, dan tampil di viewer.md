---
type: feature
priority: high
lane: standard
labels: []
blocked_by: []
related: [261204091902]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Sekarang klasifikasi area (Core, Supporting, Generic) beserta alasannya disimpan di dokumen terpisah di repo aplikasi (DEV-5), dan agent modeler menyerahkannya sebagai dokumen. Pemilik memutuskan area hidup di kode:
- Setiap folder area di bawah folder use case punya satu berkas bernama sama dengan foldernya, meminjam cara Java (nama konstruktor sama dengan nama kelas): area `contract` punya berkas `contract.ts` di foldernya. Bukan `area.ts` dan bukan `README.md`.
- Untuk sekarang isinya komentar saja: klasifikasi, alasannya, dan keputusan pemilik. Bentuk kodenya belum dibayangkan pemilik.
- Area ditampilkan di viewer.
- Kasus tepi: area tanpa use case (misalnya Identity, Generic, dianggap sudah ada) menjadi folder yang hanya berisi berkas area itu.

## Request

Klasifikasi area dan alasannya ditulis di kode, satu berkas per folder area, menggantikan dokumen klasifikasi area; viewer menampilkannya; aturan, skill, dan agent modeler mengikutinya.

## Done when

- [ ] (owner) Kalimat aturan baru tentang berkas area (nama, letak, isi komentar, kasus area tanpa use case) disetujui pemilik.
- [ ] Aturan klasifikasi area di dokumen praktik menunjuk berkas area di kode, bukan dokumen terpisah; rujukan ke dokumen klasifikasi lama diselaraskan.
- [ ] Agent modeler dan skill tahap depan menyerahkan klasifikasi sebagai berkas area, bukan dokumen.
- [ ] Viewer menampilkan setiap area dengan klasifikasi dan alasannya, termasuk area tanpa use case.
- [ ] Explorer memeriksa bentuk berkas area bila aturannya bisa dijaga mesin (misalnya folder area tanpa berkas area), dengan tes.
- [ ] Keputusan tercatat di TEMUAN.md; skill `skeleto` mengetahuinya; versi plugin dinaikkan.

## Out of scope

Bentuk kode area selain komentar (belum dibayangkan pemilik).
