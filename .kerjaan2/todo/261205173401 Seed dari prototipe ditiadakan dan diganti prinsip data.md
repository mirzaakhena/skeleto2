---
type: task
priority: high
lane: standard
labels: []
blocked_by: []
related: []
touches: [docs, skills, agents, REVIEW_CHECKLIST.md, TEMUAN.md]
created: 2026-12-05 17:34
---

## Background

DEV-23 (keputusan pemilik 2026-12-04) mewajibkan data contoh prototipe disalin menjadi konstanta seed bernama di gateway memori setiap entity (dan di gateway database, dimasukkan oleh langkah pengisian data khusus pengembangan dan tes), dengan JSDoc yang menyebut berkas dan baris prototipe asalnya. Aturan itu tersebar di dokumen proses pengembangan, ringkasan skill skeleto, daftar periksa reviewer, catatan riwayat di docs/README.md, dan TEMUAN.md.

Pemilik (2026-12-05, diteruskan dari sesi foreman Nukitu): data di prototipe frontend hanya dummy untuk ditunjukkan ke klien, bukan kebenaran; setelah integrasi, frontend tidak tahu apa-apa soal data dan semua data berasal dari backend. Alur, aturan, dan cara layar merangkai kalimat tetap diambil dari prototipe, nilainya tidak. Bagian DEV-23 tentang bentuk implementasi gateway (database atau memori, ditanyakan sekali) tidak diubah.

Prinsip pengganti, kata-kata yang disetujui pemilik:
1. Backend tidak wajib berisi data, dan datanya tidak harus berasal dari prototipe. Database boleh kosong.
2. Yang diuji adalah logic, bukan data. Kalau aplikasi dijalankan, semua aturan yang sudah disepakati harus berjalan dengan benar. Contohnya tahap Kontrak, Offer yang tidak dijawab sampai batas waktu, uang yang ditahan dan dilepas, serta siapa boleh melihat apa.
3. Setiap tes menyiapkan data rekayasanya sendiri. Data itu dibuat hanya untuk membawa sistem ke kondisi tertentu, misalnya "Kontrak sedang Berjalan dan Mitra meminta tambah jam". Setelah itu logic-nya dijalankan dan hasilnya diperiksa. Data rekayasa ini bukan acuan, hanya alat untuk menguji.

## Request

Aturan seed dari prototipe hilang sepenuhnya dari aturan Skeleto, tanpa aturan peralihan untuk aplikasi lama. Ketiga prinsip di atas menjadi prinsip utama Skeleto yang berlaku untuk semua aplikasi, ditulis di tempat yang dibaca setiap sesi yang membangun aplikasi, dengan kata-kata pemilik. DEV-23 tinggal mengatur bentuk implementasi gateway.

## Done when

- [ ] Tidak ada lagi aturan, ringkasan, atau butir periksa yang meminta data contoh prototipe dijadikan seed, di dokumen aturan, skill, agent, maupun daftar periksa reviewer (pencarian kata "seed" di dokumen aturan hanya menyisakan catatan riwayat).
- [ ] Ketiga prinsip data tertulis sebagai prinsip utama Skeleto dengan kata-kata pemilik, di dokumen aturan yang dibaca lebih dulu, dan diringkas di skill skeleto; termasuk catatan bahwa alur, aturan, dan cara layar merangkai kalimat tetap diambil dari prototipe, nilainya tidak.
- [ ] DEV-23 hanya mengatur bentuk implementasi gateway (database atau memori, ditanyakan sekali); judul, isi, dan butir periksanya disesuaikan.
- [ ] Catatan riwayat perubahan aturan dan TEMUAN.md mencatat keputusan 2026-12-05 ini dan menandai bagian seed yang lama sebagai ditiadakan.
- [ ] Nomor versi plugin skeleto dinaikkan kalau skill atau agent-nya berubah, mengikuti kebiasaan repo.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.
