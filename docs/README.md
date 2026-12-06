# Dokumentasi praktik Skeleto

Dokumen di folder ini disusun **per komponen**: setiap berkas membahas satu hal, mulai dari definisi, alasan keberadaannya, struktur, nama dan berkas, yang boleh dan tidak boleh, sampai hubungannya dengan komponen lain.

## Status

Folder ini adalah **satu-satunya rangkaian aturan** untuk aplikasi yang dibangun di atas Skeleto. Tidak ada dokumen praktik lain. Tiga berkas di akar repo (`BEST_PRACTICES.md`, `TECHNICAL_PRACTICES.md`, `DEVELOPMENT_PROCESS.md`) sudah dihapus; tabel nomor lama ke nomor baru di bawah tetap ada untuk kutipan B, T, dan P di riwayat papan dan `TEMUAN.md`. Selain itu, `REVIEW_CHECKLIST.md` memuat setiap aturan folder ini dalam satu daftar untuk reviewer. Tes repo (`test/readme.test.ts`) memeriksa strukturnya: nomor aturan, setiap kutipan nomor, isi checklist, dan contoh kodenya terhadap contoh di README.

Aturan di sini untuk aplikasi yang Anda bangun, bukan aturan framework. Yang dijaga Skeleto sendiri saat startup (jenis komponen dan dependency-nya, urutan lapisan wrapper) ditandai **Mesin** di checklist; selebihnya Skeleto tidak memeriksanya, dan aplikasi yang tersusun lain tetap menyala.

## Lingkup

Skeleto dimulai dari **entity dan use case**. Cerita pengguna, klasifikasi area (Core, Supporting, Generic), dan prototipe mockup aplikasi berada di luar Skeleto; prototipe hanya dikenai batasan minimal supaya entity dan use case bisa disimpulkan darinya (DEV-16). Entity dan use case adalah hasil penyimpulan agent AI yang membaca kode prototipe: agent mengusulkan, pemilik memutuskan. Batas HTTP antara frontend dan backend ditulis agent sebagai kerangka controller di kode, satu berkas per area, bukan sebagai dokumen (DEV-17).

## Tujuan

Skeleto memberi kode buatan AI satu struktur standar yang dijaga mesin, supaya manusia bisa mereview dengan cepat dan bisnis bisa dibangun dari bagian yang paling penting lebih dulu.

## Prinsip data

Tiga prinsip ini berlaku untuk semua aplikasi di atas Skeleto (keputusan pemilik, 2026-12-05, `TEMUAN.md` bagian 35). Data di prototipe frontend hanya dummy untuk ditunjukkan ke klien, bukan kebenaran; setelah integrasi, frontend tidak tahu apa-apa soal data dan semua data berasal dari backend. Alur, aturan, dan cara layar merangkai kalimat tetap diambil dari prototipe; nilainya tidak.

1. Backend tidak wajib berisi data, dan datanya tidak harus berasal dari prototipe. Database boleh kosong.
2. Yang diuji adalah logic, bukan data. Kalau aplikasi dijalankan, semua aturan yang sudah disepakati harus berjalan dengan benar. Contohnya tahap Kontrak, Offer yang tidak dijawab sampai batas waktu, uang yang ditahan dan dilepas, serta siapa boleh melihat apa.
3. Setiap tes menyiapkan data rekayasanya sendiri. Data itu dibuat hanya untuk membawa sistem ke kondisi tertentu, misalnya "Kontrak sedang Berjalan dan Mitra meminta tambah jam". Setelah itu logic-nya dijalankan dan hasilnya diperiksa. Data rekayasa ini bukan acuan, hanya alat untuk menguji.

## Dua lapis

| Lapis | Isi | Siapa yang menjaga |
| --- | --- | --- |
| **Konsep** (arsitektur) | entity, use case, gateway, controller | dokumen, reviewer, tes salinan; aturan antara use case, gateway, dan config dijaga Skeleto lewat jenis bawaan `@UseCase`, `@Gateway` |
| **Mekanisme** (Skeleto) | `@UseCase`, `@Gateway`, `@Wrapper`, `@Config`, container | kode Skeleto, saat startup |

Hubungan keduanya:

| Konsep | Ditulis sebagai |
| --- | --- |
| Entity | tipe biasa dan fungsi murni; bukan komponen |
| Use case | `@UseCase` |
| Gateway | `@Gateway` |
| Controller | kode biasa di luar container; bukan komponen |
| Urusan lintas-use-case (transaksi, audit) | `@Wrapper`, dipilih per action lewat penanda tambahan |
| Sumber daya (koneksi, pengaturan, logger) | `@Config` |

## Pemisahan logika dan infrastruktur

- **Entity** memegang **aturan bisnis**: perhitungan, keputusan boleh atau tidak, invariant.
- **Use case** memegang **keputusan alur**: urutan langkah dan cabang menurut hasil entity atau gateway. Ia mengorkestrasi entity dan gateway, dan tidak memegang aturan bisnis.
- **Gateway** adalah **infrastruktur di sisi keluar**: I/O, database, file, HTTP keluar, dan semua yang tidak deterministik (jam, id baru, angka acak). Ia boleh berlogika teknis, tetapi tidak berisi aturan bisnis.
- **Controller** adalah **infrastruktur di sisi masuk**: menerima permintaan, memeriksa bentuk input, memanggil use case, dan menerjemahkan error.

## Lingkup

Skeleto menangani **low level design**: struktur di dalam satu aplikasi (komponen, nama, berkas, dependency, transaksi). **High level design** (pembagian sistem, layanan, broker pesan, deployment) berada di luar dokumen ini.

## Cara mereview

Review berjalan dalam dua lapis (keputusan pemilik, 2026-11-22):

| Lapis | Pertanyaan | Ditangani oleh |
| --- | --- | --- |
| 1. Kepatuhan konsep | apakah kode mengikuti struktur: jenis komponen, dependency, nama, berkas, penanda | mesin (Skeleto) dan LLM |
| 2. Logika dan requirement | apakah kode melakukan yang diminta bisnis, dan benar | sebagian LLM, sebagian reviewer manusia |

Lapis pertama dibuat semekanis mungkin, supaya waktu manusia terpakai di lapis kedua. [REVIEW_CHECKLIST.md](../REVIEW_CHECKLIST.md) memuat setiap aturan di folder ini, tingkatnya, dan siapa yang memeriksanya: mesin, reviewer, atau proses.

Aturan dibaca **per lingkup**: reviewer yang sedang membaca use case cukup menerapkan aturan di [use-case.md](konsep/use-case.md), ditambah aturan umum di [komponen.md](teknis/komponen.md). Itulah alasan dokumen dipecah per komponen.

## Daftar dokumen

| Dokumen | Isi |
| --- | --- |
| [konsep/entity.md](konsep/entity.md) | objek bisnis dan aturannya; error bisnis; `@Entity`, `@State`, `@Ref`, tipe nilai |
| [konsep/use-case.md](konsep/use-case.md) | operasi bisnis dan orkestrasinya; aktor, transisi, `// Step:`; kerangka tes transisi; tes use case |
| [konsep/gateway.md](konsep/gateway.md) | jalan keluar; sistem luar; perubahan bersamaan; efek di luar penyimpanan |
| [konsep/controller.md](konsep/controller.md) | jalan masuk; penerjemahan error; container |
| [teknis/komponen.md](teknis/komponen.md) | aturan yang berlaku untuk semua komponen: dua tahap, nama, berkas, penanda, judul, data penanda, tes integrasi; aturan untuk setiap tes aplikasi dan hasil `check` |
| [teknis/action.md](teknis/action.md) | `@UseCase`, `@Gateway` dan context |
| [teknis/wrapper.md](teknis/wrapper.md) | `@Wrapper`; transaksi; pengamat gateway |
| [teknis/config.md](teknis/config.md) | `@Config`; config asinkron |
| [teknis/use-case-gateway-bawaan.md](teknis/use-case-gateway-bawaan.md) | `@UseCase` dan `@Gateway` sebagai jenis bawaan Skeleto |
| [proses/tahap-depan.md](proses/tahap-depan.md) | tahap di luar Skeleto: wawancara, klasifikasi area, draft, prototipe, kerangka controller, titik jenuh, dan usulan yang diserahkan ke tahap berikutnya (DEV-1 sampai DEV-6, DEV-15 sampai DEV-18) |
| [proses/pengembangan.md](proses/pengembangan.md) | batas dan urutan membangun dari entity dan use case: kerangka, arsip draft, Core lebih dulu, urutan use case, bentuk implementasi gateway, tempat aturan khusus satu aplikasi (DEV-7 sampai DEV-14, DEV-19, DEV-20, DEV-22 sampai DEV-24) |
| [proses/utang-teknis.md](proses/utang-teknis.md) | celah, keputusan, asumsi, rekomendasi, id, stub, jalan pintas, dan kode usang |

## Cara membaca aturan

Setiap aturan punya nomor dengan awalan dokumennya (`ENT-1`, `UC-3`, `GW-6`, ...). Nomor tidak pernah dipakai ulang.

| Tingkat | Artinya |
| --- | --- |
| **Wajib** | kode yang melanggarnya salah, atau akan salah setelah perubahan berikutnya; review meminta perbaikan |
| **Opsional** | anjuran; kode yang menyimpang menuliskan alasannya |

Selain itu ada satu tanda di dalam teks:

| Tanda | Artinya |
| --- | --- |
| **Usulan, belum diputuskan pemilik** | belum berlaku; dicatat supaya bisa diputuskan |

## Pemetaan nomor lama ke nomor baru

| Lama | Baru | | Lama | Baru | | Lama | Baru |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B1 | DEV-2 | | T1 | KOM-1 | | P1 | DEV-1 |
| B2 | UC-6 | | T2 | KOM-2, CFG-3 | | P2 | DEV-3 |
| B3 | CTL-4 | | T3 | KOM-3 | | P3 | DEV-4 |
| B4 | CTL-6 | | T4 | KOM-4 | | P4 | DEV-5 |
| B5 | UC-1, GW-1 | | T5 | KOM-5 | | P5 | DEV-6 |
| B6 | UC-2 | | T6 | KOM-6 | | P6 | DEV-7 |
| B7 | UC-3 | | T7 | KOM-7 | | P7 | DEV-8 |
| B8 | UC-4, GW-12 | | T8 | KOM-8 | | P8 | DEV-11 |
| B9 | UC-5 | | T9 | KOM-9 | | P9 | DEV-9 |
| B10 | UC-7, UC-16 | | T10 | KOM-10 | | P10 | DEV-10 |
| B11 | ENT-1 | | T11 | WRP-1 | | P11 | DEV-12 |
| B12 | ENT-2 | | T12 | WRP-2 | | P12 | DEV-14 |
| B13 | ENT-3 | | T13 | GW-5, CFG-2 | | P13 | UTG-4 |
| B14 | UC-8 | | T14 | WRP-3 | | P14 | UTG-5 |
| B15 | GW-4 | | T15 | WRP-4, GW-10 | | | |
| B16 | ENT-9 | | T16 | CFG-1 | | | |
| B17 | ENT-4 | | T17 | CTL-5 | | | |
| B18 | UC-9 | | T18 | UC-13 | | | |
| B19 | GW-3 | | T19 | UC-14 | | | |
| B20 | GW-15 | | T20 | ENT-8 | | | |
| B21 | GW-2 | | T21 | KOM-11 | | | |
| B22 | UC-10, GW-2 | | T22 | KOM-12 | | | |
| B23 | UC-11, ACT-3, tabel context di action.md | | T23 | GW-14 | | | |
| B24 | CTL-2 | | T24 | UC-15 | | | |
| B25 | ENT-5, CTL-3, UTG-2 | | T25 | UTG-1 | | | |
| B26 | CTL-3 | | T26 | WRP-6 | | | |
| B27 | CTL-1 | | T27 | UTG-3 | | | |
| B28 | UC-12, GW-6 | | | | | | |
| B29 | GW-6 | | | | | | |
| B30 | GW-7 | | | | | | |
| B31 | GW-8 | | | | | | |
| B32 | GW-13 | | | | | | |
| B33 | GW-9 | | | | | | |
| B34 | GW-10 | | | | | | |
| B35 | GW-11 | | | | | | |
| B36 | ENT-6 | | | | | | |
| B37 | ENT-7 | | | | | | |

Nomor 1 dari awalan ACT ("setiap action adalah use case atau gateway") dihapus sebagai aturan karena selalu benar dengan sendirinya; nomornya tidak dipakai ulang.

Aturan yang dirumuskan baru dari isi lama: CFG-3 (bagian pengecualian T2), GW-12 (bagian B8), dan UTG-2 (bagian B25). Aturan yang tidak punya padanan lama: GW-17 (jenis gateway, keputusan pemilik, 2026-12-02), GW-18 (notifikasi lewat gateway `effect` bertanda utang, keputusan pemilik, 2026-12-04), ACT-2, ACT-3 (keputusan pemilik tentang context), ACT-4 (keputusan pemilik, 2026-12-02: setiap use case dan gateway memakai `ActionHandler`), WRP-5 (urutan lapisan wrapper), WRP-7 (wrapper yang urutannya penting ditulis di satu berkas), dan UC-16 (use case yang menulis ditandai `@Transaction`, query tidak). DEV-13 menuliskan keputusan pemilik tentang urutan kerja di dalam satu area.

B10 terbagi dua (keputusan pemilik, 2026-11-22): UC-7 mempertahankan "query tidak pernah menulis", dan UC-16 mewajibkan `@Transaction` di setiap use case, termasuk query. Aturan UC-16 diubah (keputusan pemilik, 2026-11-25): hanya use case yang menulis memakai `@Transaction`, query tidak; config `Database` menyerahkan transaksi dari context kalau ada dan koneksi biasa kalau tidak. Tingkat B1 berubah dari Opsional menjadi Wajib sebagai DEV-2 (keputusan pemilik, 2026-11-22).

Seed dari prototipe ditiadakan (keputusan pemilik, 2026-12-05, `TEMUAN.md` bagian 35): bagian seed di DEV-23 dan di catatan di bawah ini tidak berlaku lagi dan tidak diganti aturan peralihan; DEV-23 hanya mengatur bentuk implementasi gateway. Gantinya tiga prinsip data di atas.

DEV-23 diubah (keputusan pemilik, 2026-12-04, `TEMUAN.md` bagian 34): bentuk implementasi gateway, database sebenarnya atau memori, ditanyakan sekali per aplikasi sebelum gateway pertama dibangun, ditulis sebagai celah `// TechDebt` lalu `// Decision <id> (TechDebt)`, dan seed dari prototipe dipakai pada bentuk apa pun.

DEV-22 dan DEV-23 ditambahkan (keputusan pemilik, 2026-12-04, `TEMUAN.md` bagian 26): urutan pengerjaan use case menurut fase dan jenis, dan seed gateway memori dari data contoh prototipe; DEV-19 kini meminta `@Transaction` di kerangka.

DEV-5, DEV-6, DEV-9, dan DEV-11 diubah, dan DEV-15 sampai DEV-20 ditambahkan (keputusan pemilik, 2026-12-01): kode menjadi satu-satunya sumber kebenaran, `docs/CORE.md` tidak ada lagi, `docs/GLOSSARY.md` hanya memuat arti istilah yang tidak jelas dari kode, `docs/AREAS.md` memuat klasifikasi semua area dan keputusan lintas berkas, dan proses berjalan lewat draft, mockup, titik jenuh, kerangka, dan arsip draft.

DEV-5 diubah lagi (keputusan pemilik, 2026-12-04): klasifikasi area dan alasannya tidak lagi di `docs/AREAS.md`, tetapi di berkas area di kode, `src/usecase/<area>/<area>.ts`, hanya komentar; keputusan pemilik tentang area ditulis di sana sebagai `// Decision`, dan `docs/AREAS.md` tidak ada lagi. Penanda `@Area {"class": ...}` di dalamnya dipakai sementara atas keberatan pemilik terhadap penanda baru, dan bukan penanda Skeleto.

Riwayat, sudah digantikan oleh paragraf di bawah: DEV-10 pernah diubah (keputusan pemilik, 2026-11-25, atas permintaan nukitu): nama berkas peta boleh berawalan indeks urutan `NN-` yang bukan bagian dari nama proses, dan id celah tetap seumur hidupnya, unik di seluruh aplikasi, dan dipertahankan ketika celah pindah ke peta lain; nama proses hanya membentuk id saat celah dibuat.

DEV-10, UTG-1, UTG-2, dan UTG-3 diubah, dan ENT-10 sampai ENT-15, UC-17 sampai UC-20, GW-16, KOM-13, KOM-14, serta UTG-6 sampai UTG-9 ditambahkan (keputusan pemilik, 2026-12-01, `TEMUAN.md` bagian 21): celah tidak lagi didefinisikan sebagai id di peta skenario, dan peta JSON bukan sumber lagi. Celah terbuka `// TechDebt <id>`, dijawab `// Decision <id>` di tempat yang sama, asumsi dan rekomendasi ditulis di kode, id 6 karakter acak dari alat (keputusan pemilik, 2026-12-02), dan alur serta konsep dibaca dari penanda JSON, `@Entity`, `@State`, `@Ref`, judul dari baris pertama JSDoc, dan `// Step:`. UTG-2 tetap, dengan id 6 karakter. Peta uang dibuang tanpa aturan pengganti, dan urutan kotak di diagram adalah urusan explorer, bukan aturan. DEV-10 sebelumnya mengatur peta skenario; nomornya tidak dipakai ulang dan isinya diganti.

DEV-16, DEV-17, dan DEV-19 diubah (keputusan pemilik, 2026-12-02, `TEMUAN.md` bagian 21): Skeleto dimulai dari entity dan use case, dan prototipe di luar Skeleto hanya dikenai batasan minimal (DEV-16); DEV-17 yang dulu mewajibkan `import type` kini menyatakan bahwa batas HTTP ditulis sebagai kerangka controller (`TEMUAN.md` bagian 28 dan 32); prototipe bebas bahasa dan tidak diperlakukan khusus menurut bahasanya. Aturan kedua puluh satu dari awalan DEV, yang pernah mewajibkan `import type` untuk prototipe webapp TypeScript, dihapus karena backend menyimpulkan tipenya dari prototipe; nomornya tidak dipakai ulang.

UC-21 ditambahkan (keputusan pemilik, 2026-12-01 dan 2026-12-02): Request dan Response hanya memuat data murni, dan tanggal ditulis teks berformat ISO. Himpunan yang sah disetujui pemilik pada 2026-12-02; `check` di explorer menjaganya.

UC-22 ditambahkan (keputusan pemilik, 2026-12-02, `TEMUAN.md` bagian 21 butir 7): use case berisiko ditandai `"risk": true` di `@UseCase`, dan tes perpindahannya memakai pembantu tes explorer yang menulis hasil ke berkas yang dibaca `build`. UC-19 tetap, nomornya tidak berubah.

UC-23 ditambahkan (keputusan pemilik, 2026-12-04, `TEMUAN.md` bagian 31): sebelum kode use case ditulis, agent menulis satu `test.todo` untuk setiap transisi di berkas tes yang mencerminkannya, dan menggantinya dengan tes `assertTransition` saat use case dibangun.

DEV-16 diubah (keputusan pemilik, 2026-12-03, `TEMUAN.md` bagian 23): repository dummy prototipe boleh menjalankan logika bisnis, dan logika yang ada saat titik jenuh adalah aturan yang disepakati dengan client, bukan dugaan; agent modeler membacanya sebagai sumber aturan dengan bukti berkas dan baris. Yang tidak dijalankan dan tidak tampak tetap menjadi celah. Satu metode repository sama dengan satu use case tidak berubah.

KOM-15 sampai KOM-19 dan DEV-24 ditambahkan, dan UC-14 serta UTG-6 diperluas, atas permintaan pemilik (2026-12-06) supaya pelajaran tentang tes, penanda keputusan, dan hasil `check` dari pekerjaan aplikasi menjadi aturan umum: tes yang berdiri sendiri, tidak bergantung pada jam dinding, penjaga yang memeriksa sendiri, cabang yang tesnya terbukti bisa gagal, pembanding yang tidak disamakan, `Decision` yang hanya memuat jawaban pemilik, dan `check` tanpa peringatan baru. Aturan yang hanya berlaku untuk satu aplikasi ditulis di `CLAUDE.md` aplikasi itu (DEV-24).
