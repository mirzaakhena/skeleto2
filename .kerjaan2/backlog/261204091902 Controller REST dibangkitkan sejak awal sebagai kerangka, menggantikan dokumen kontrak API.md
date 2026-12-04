---
type: feature
priority: high
lane: standard
labels: []
blocked_by: []
related: [261204091901, 261204091908]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Sekarang agent modeler menyerahkan draf kontrak API sebagai dokumen teks (DEV-17), dan kontrak API dianggap artefak di luar Skeleto. Pemilik memutuskan:
- Seperti entity dan use case, controller wajib dibangkitkan di awal sebagai kerangka (implementasi boleh masih kosong) dan sudah memanggil use case-nya. Modeler menulis kerangka controller sebagai pengganti dokumen kontrak API.
- Semua controller dianggap REST. Controller berupa pendengar event (consumer) mungkin ada nanti.
- Untuk sementara Express.js. OpenAPI dilewati dulu.
- Controller Express adalah paket tambahan di dalam repo skeleto, bukan bagian inti Skeleto: inti tetap tidak tahu HTTP (CLAUDE.md bagian 2).
- Pertanyaan terbuka yang sekarang ada di dokumen kontrak API Nukitu (kode status dan bentuk error, autentikasi dan kepemilikan, idempotensi aksi uang, unggah berkas, paging, kalimat layar) menjadi TechDebt atau Decision di kode controller supaya masuk antrean (Queue) viewer.
Catatan: generator kode pernah dibatalkan (tiket 261118104605) karena kerangka ditulis LLM; di sini yang menulis kerangka tetap agent modeler, paket tambahan hanya menyediakan cara controller Express memanggil use case.

## Request

Controller REST ditulis sebagai kerangka sejak awal oleh agent modeler, memanggil use case-nya, di atas paket Express tambahan di repo skeleto yang terpisah dari inti; dokumen kontrak API tidak diserahkan lagi; pertanyaan terbuka tentang batas HTTP menjadi penanda utang atau keputusan di controller.

## Done when

- [ ] (owner) Kalimat aturan baru tentang controller (letak, nama, hubungannya dengan use case, pengganti dokumen kontrak API) dan perubahan DEV-17 disetujui pemilik.
- [ ] Ada paket controller Express di repo skeleto, terpisah dari inti; inti tetap tanpa pengetahuan HTTP dan tetap hanya bergantung pada ts-morph.
- [ ] Sebuah controller kerangka di contoh aplikasi memanggil use case-nya dan menyala di bawah Skeleto, dengan tes.
- [ ] Agent modeler dan skill tahap depan menulis kerangka controller, bukan dokumen kontrak API; pertanyaan terbuka batas HTTP ditulis sebagai TechDebt atau Decision di controller dan terhitung di antrean viewer.
- [ ] Keputusan tercatat di TEMUAN.md; skill `skeleto` mengetahuinya; versi plugin dinaikkan.
- [ ] Typecheck, tes, dan build lulus.

## Out of scope

OpenAPI; controller pendengar event (consumer); kerangka kerja HTTP selain Express.
