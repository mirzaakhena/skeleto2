---
type: bug
priority: high
lane: standard
labels: []
blocked_by: []
related: []
touches: [explorer/src]
created: 2026-12-05 04:42
---

## Background

Pemilik memakai halaman viewer explorer untuk melihat hasil pengembangan aplikasi Nukitu. Dilaporkan sesi Nukitu atas permintaan pemilik (2026-12-05): membuat halaman viewer untuk Nukitu (commit 237a4f9, 288 berkas, sekitar 18.300 baris, 31 entity, 137 use case di 19 area, 49 use case Core sudah dibangun penuh dengan banyak cabang, transisi, gateway, dan Step) butuh sekitar 9 menit dengan CPU 100% di satu thread, tanpa keluaran apa pun sampai akhir. Membaca dan memeriksa kode yang sama (`read`, `check`) selesai sekitar 1 detik. Saat semua use case Nukitu masih kerangka (commit d93009b), membuat halaman selesai dalam beberapa detik, jadi waktunya membengkak seiring isi use case (cabang dan transisi). Dugaan pelapor, belum dibuktikan: halaman yang menghitung kombinasi cabang atau transisi (combinations, complexity, rejections, sequence) menelusuri sesuatu secara eksponensial. Profil belum berhasil diambil.

## How to reproduce

1. Di `/Users/mirza/Workspace/nukitu` (commit 237a4f9), pasang explorer dari `main` repo ini.
2. Jalankan `time npx skeleto-explorer build src /tmp/explorer-out`.
3. Perintah berjalan sekitar 9 menit dengan CPU penuh; folder keluaran kosong sampai menit terakhir, lalu 20 halaman ditulis sekaligus.

## Request

Membuat halaman viewer untuk Nukitu kembali ke hitungan detik, dengan isi halaman yang sama seperti sekarang. Penyebabnya ditemukan dengan mengukur, bukan menebak, dan dicatat di ticket. Selama membuat halaman, pemakai melihat kemajuan (halaman mana yang sedang dibuat), supaya proses yang lama tidak terlihat macet.

## Done when

- [ ] Penyebab lambatnya tercatat di ticket, berdasarkan pengukuran waktu per halaman atau profil pada kode Nukitu commit 237a4f9.
- [ ] Membuat halaman viewer untuk Nukitu commit 237a4f9 selesai dalam waktu kurang dari 30 detik di mesin pemilik.
- [ ] Isi halaman yang dihasilkan sama dengan sebelum perbaikan, kecuali kalau perbedaannya dijelaskan di ticket dan disetujui pemilik.
- [ ] Selama membuat halaman, perintah menulis kemajuan (misalnya nama halaman yang sedang atau sudah dibuat) sehingga pemakai tahu prosesnya berjalan.
- [ ] Ada tes yang gagal kalau penelusuran yang lambat itu kembali (misalnya contoh kecil dengan banyak cabang yang harus selesai dalam batas waktu wajar).
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.
