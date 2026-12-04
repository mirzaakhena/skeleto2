---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261204091905, 261204091908]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik memutuskan urutan pengerjaan use case setelah kerangka, bukan menurut abjad:
- Core query, lalu Core command, lalu Supporting query, lalu Supporting command, lalu Generic. Di dalam setiap fase, dari yang paling mudah (halaman Complexity di viewer sudah mengurutkan menurut beban).
- Query atau command disimpulkan dari kode: use case yang hanya memanggil gateway `kind` "read" (GW-17) adalah query.
- Yang belum diputuskan boleh dibuat dummy dengan tanda TechDebt. Sebagian TechDebt Core akan terselesaikan di fase Supporting, dan sebagian boleh tersisa sampai Generic selesai (misalnya API alamat peta, payment gateway yang belum diputuskan).
- Usulan pendukung: data contoh prototipe (di Nukitu: dunia contoh di aplikasi mobile) dijadikan seed gateway memori, supaya query diuji pada data yang sama dengan yang dilihat client. Command Core diurutkan mengikuti peta state: kelahiran, jalur utama, lalu cabang.
Aturan proses sekarang (pengembangan Core lebih dulu) belum menyebut urutan di dalam Core maupun pembedaan query dan command.

## Request

Aturan proses menetapkan urutan pengerjaan use case menurut fase (Core query, Core command, Supporting query, Supporting command, Generic), mudah ke sulit di dalam fase, dengan command Core mengikuti peta state, dummy bertanda utang untuk yang belum diputuskan, dan data contoh prototipe sebagai seed gateway memori.

## Done when

- [ ] (owner) Kalimat aturan urutan pengerjaan, termasuk aturan seed dari data contoh prototipe, disetujui pemilik.
- [ ] Aturannya tertulis di dokumen proses, dengan cara menentukan query atau command dari kode dan cara menentukan "mudah" yang bisa diulang.
- [ ] Skill `skeleto` memandu agent mengikuti urutan itu.
- [ ] Keputusan tercatat di TEMUAN.md; versi plugin dinaikkan.

## Out of scope

Halaman viewer yang menampilkan urutan ini (tiket halaman rencana dan kemajuan).
