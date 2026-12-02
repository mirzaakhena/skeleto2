---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261201133006, 261201133002]
touches: [docs/proses/utang-teknis.md, docs/proses/pengembangan.md, docs/konsep/entity.md, docs/README.md, REVIEW_CHECKLIST.md, test/readme.test.ts, TEMUAN.md, skills/skeleto/SKILL.md]
created: 2026-12-02 08:26
---

## Background

Keputusan pemilik 2026-12-02: id celah, keputusan, asumsi, dan rekomendasi bukan lagi `YYMMDDHHMM` + dua digit urutan (12 digit), tetapi **6 karakter acak** dari alfabet 32 karakter tanpa karakter yang mudah tertukar. Tidak ada penghitung, zona waktu, atau berkas status; alat memeriksa kode dan mengundi ulang bila bentrok (tiket 261201133006). Aturan di dokumen praktik yang baru mendarat (tiket 261201133002) masih menulis id 12 digit.

## Request

Ubah semua aturan, contoh, tes, dan keputusan tertulis dari id 12 digit menjadi id 6 karakter acak, dengan satu rumusan yang sama: panjang 6, alfabet 32 karakter (tertulis lengkap di satu tempat), dibuat oleh alat dan bukan ditulis tangan, unik di kode aplikasi. Tidak ada kalimat tentang waktu, zona waktu, atau urutan yang tersisa.

## Done when

- [ ] UTG-8 diganti rumusannya (id 6 karakter acak dari alfabet yang tertulis, dibuat alat, tidak ditulis tangan), dan setiap tempat lain yang menyebut 12 digit atau `YYMMDDHHMM` (aturan UTG-1 sampai UTG-3, ENT-5 dan aturan entity yang membawa id celah, DEV-14 dan teks proses, `docs/README.md`) diperbarui; contoh id memakai bentuk baru.
- [ ] Baris `REVIEW_CHECKLIST.md` untuk UTG-2 dan UTG-8 mengikuti rumusan baru, urutan baris tetap mengikuti urutan aturan di `docs/`.
- [ ] Tes di `test/readme.test.ts` yang menegaskan "12 digit" dan `YYMMDDHHMM` diganti dengan tegasan bentuk baru; seluruh tes `readme` lulus.
- [ ] `TEMUAN.md` bagian 21 butir 6 dikoreksi dengan keputusan 2026-12-02 (id 6 karakter acak, alasan: tidak mau memelihara penghitung), tanpa menghapus alasan lama; migrasi id lama nukitu tetap tugas sisi nukitu dan tidak dikerjakan di sini.
- [ ] `skills/skeleto/SKILL.md` dan berkas lain di repo tidak lagi menyebut id 12 digit (cek dengan pencarian).

## Out of scope

Pembuat id sendiri (261201133006) dan pemeriksa bentuk id di `check` (261201211202). Migrasi id lama di nukitu.
