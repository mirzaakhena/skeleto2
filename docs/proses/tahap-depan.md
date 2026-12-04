# Tahap depan: cerita, klasifikasi, dan prototipe

Tahap yang berada di **luar Skeleto**: dari cerita pengguna sampai usulan yang disetujui pemilik. Dokumen ini memuat DEV-1 sampai DEV-6 dan DEV-15 sampai DEV-18. Tahap sesudahnya, dari entity dan use case, ada di [pengembangan.md](pengembangan.md) (DEV-7 sampai DEV-14, DEV-19, DEV-20). Nomor aturan tidak berubah karena pemecahan ini.

## Batas lingkup

Skeleto dimulai dari **entity dan use case**. Cerita pengguna, klasifikasi area (Core, Supporting, Generic), dan prototipe mockup aplikasi berada **di luar Skeleto**: bentuknya bebas, dan Skeleto hanya mengenakan **batasan minimal** pada prototipe supaya entity dan use case bisa disimpulkan darinya (DEV-16). Prototipe bebas bahasa dan kerangka kerjanya (aplikasi web, Flutter, atau lainnya); agent membaca kodenya apa adanya, tanpa perlakuan khusus menurut bahasanya.

Entity dan use case adalah **hasil penyimpulan (inferensi)** agent AI yang membaca dan menganalisis kode prototipe. Agent mengusulkan, dan pemilik yang memutuskan. Skeleto sendiri tidak tahu apa pun tentang HTTP: batas HTTP antara frontend dan backend adalah urusan lapis controller, yang ditulis agent sebagai kerangka di kode, di luar inti Skeleto (DEV-17).

Langkah wawancara, klasifikasi, dan prototipe di bawah ini menjelaskan cara agent dan pemilik bekerja di sekitar Skeleto, bukan bagian dari yang dijaga Skeleto.

## Kapan berlaku

Proses ini berlaku untuk **aplikasi baru, atau bagian besar baru dari aplikasi**. Tidak berlaku untuk setiap perubahan: perubahan pada aplikasi yang sudah ada dimulai dari use case yang disentuhnya.

Skeleto tidak memeriksa aturan apa pun di sini. Aturannya disepakati antara agent dan pemilik, dan hasilnya ditinggalkan agent dalam berkas yang bisa dibaca reviewer.

## Yang diserahkan ke tahap berikutnya

Hasil tahap ini adalah **usulan yang disetujui pemilik**: kerangka kode untuk entity dan use case (penanda JSON, dan `Planned` pada use case yang belum dibangun) yang diperiksa pemilik lewat viewer, berkas area untuk setiap area yang memuat klasifikasi beserta alasannya, ditulis di kode sebagai komentar (DEV-3, DEV-4, DEV-5), dan kerangka controller REST, satu berkas per area, yang sudah memanggil use case-nya (DEV-17). Tahap berikutnya ([pengembangan.md](pengembangan.md)) mulai dari usulan itu.

## Ringkasan

Kode adalah satu-satunya sumber kebenaran (keputusan pemilik, 2026-12-01): dokumen yang mengulang isi kode dibuang, karena ia pasti basi. Proses sebelum kode karena itu berbentuk **draft yang sementara**, bukan dokumen yang dipertahankan berdampingan dengan kode (keputusan pemilik, 2026-12-01).

1. **Wawancara dan klasifikasi area** (Core, Supporting, Generic) menghasilkan draft pertama dalam plaintext (DEV-1, DEV-3 sampai DEV-5, DEV-15).
2. **Prototipe** (di luar Skeleto, dalam bahasa dan kerangka kerja apa pun, dengan data contoh) dijelajahi bersama pemilik; hasilnya memperbarui draft, dan keduanya diulang bolak-balik. Dari kode prototipe agent menyimpulkan entity dan use case, dan pemilik memutuskannya (DEV-2, DEV-16, DEV-17).
3. **Titik jenuh**: tidak ada perubahan lagi, setiap layar dan setiap aksinya sudah disepakati (DEV-18).

| Bagian | Hasil | Aturan |
| --- | --- | --- |
| Wawancara dan klasifikasi | draft plaintext; klasifikasi area | DEV-1, DEV-3 sampai DEV-5, DEV-15 |
| Prototipe, bolak-balik dengan draft | prototipe yang memenuhi batasan minimal; draft yang diperbarui; kerangka controller | DEV-2, DEV-16, DEV-17 |
| Titik jenuh | kesepakatan bahwa draft tidak berubah lagi | DEV-18 |

Ada tiga kegiatan yang harus dibedakan:

| Kegiatan | Bersamaan? |
| --- | --- |
| **Menemukan**: calon entity, use case, layar, aksi, celah | ya, bersamaan dan berulang, di draft dan prototipe |
| **Memutuskan**: kelas area, istilah resmi, titik jenuh | tidak; pemilik yang memutuskan |
| **Menulis kode** | setelah titik jenuh, menurut DEV-11 dan DEV-13 |

## Aturan wajib

### DEV-1. Mulai dari cerita pengguna, lalu wawancarai sampai area bisnisnya terlihat

Pengguna menceritakan apa yang mau dibangun, siapa pemakainya, dan bagaimana cara kerjanya. Agent lalu mewawancarai pengguna, dengan pertanyaan dalam bahasa bisnis, sampai **area bisnis** bisa disebut: bagian bisnis yang punya tujuan sendiri, misalnya stok, pemesanan, atau tagihan. Agent tidak mulai merancang sebelum bisa menyebutnya.

Cerita pengguna biasanya berbentuk aktivitas yang melibatkan sesuatu: "pelanggan memesan teknisi; kalau teknisi menerima, jadwalnya terkunci". Karena itu **calon entity dan calon use case ditemukan bersamaan**: kata bendanya (*pelanggan, teknisi, pesanan, jadwal*) menjadi calon entity, dan kata kerjanya (*memesan, menerima*) menjadi calon use case. Keduanya dicatat sebagai kandidat istilah, belum resmi. Celah yang muncul ("bagaimana kalau teknisi tidak menjawab?") menjadi pertanyaan wawancara berikutnya.

Klasifikasi (DEV-3) hanya sebaik daftar area yang menjadi dasarnya. Hasil wawancara ditulis sebagai draft (DEV-15), dan kandidat istilahnya belum resmi. Agent yang merancang dari deskripsi pertama mengisi kekosongan dengan tebakan, dan tebakan yang salah tentang bisnis baru terlihat setelah banyak hal dibangun di atasnya.

### DEV-2. Screen adalah petunjuk: terima sebagai bahan, lalu gali use case-nya

Manusia hampir selalu menjelaskan kebutuhannya lewat screen: "saya ingin yang seperti ini". Itu wajar, dan tidak ditolak. Daftar screen menyebut apa yang ditampilkan, sedangkan daftar use case menyebut apa yang dilakukan bisnis: backend yang dibangun ke bawah dari satu screen berbentuk screen itu, dan kehilangan aturan yang kebetulan tidak tampil di screen mana pun. Screen hanya puncak gunung es. Dari setiap screen yang ditunjukkan, agent menggali use case di baliknya:
- apa yang **diputuskan** ketika tombol ditekan;
- apa yang bisa **gagal**, dan apa jawabannya;
- **siapa lagi** yang memanggil operasi yang sama (job, sistem lain);
- apa yang terjadi kalau dua orang melakukannya **bersamaan**.

**Prototipe** adalah cara utama mempelajari alur bersama pemilik (DEV-16). Prototipe cenderung menarik use case ke arah layar, jadi setiap layar dan setiap aksinya tetap digali menjadi use case seperti di atas, dan UC-6 tetap menjadi penjaganya: Request dan Response dibentuk menurut operasi bisnis, bukan menurut layar. Prototipe menunjukkan bentuk interaksi; state, waktu, dan celah yang tidak tampak di layar ditulis di draft (DEV-15).

Agent juga menjelaskan kepada pemilik, dalam bahasa awam, bahwa screen yang selesai belum berarti aplikasinya selesai. Screen yang use case-nya belum dibangun sengaja belum lengkap, bukan rusak.

### DEV-3. Klasifikasikan setiap area bisnis sebagai Core, Supporting, atau Generic

Satuan klasifikasi adalah **area bisnis**: satu set use case yang saling bergantung. Satu use case mengubah state yang menentukan use case lain bisa bergerak, sehingga semua use case dalam area Core adalah Core. Setengah area yang dibangun dalam-dalam sementara setengahnya dibiarkan sebagai stub tidak akan berjalan.

Kelasnya diukur dari **kapan bagian itu harus ada** (keputusan pemilik, 2026-11-22):

| Kelas | Artinya | Contoh |
| --- | --- | --- |
| **Core** | area yang mewujudkan tujuan utama aplikasi dibuat. Kalau tujuan itu belum tercapai, Core belum selesai. | alur aplikasi, state utama, peran pengguna yang terlibat |
| **Supporting** | kemampuan yang dibutuhkan Core, tetapi versi aslinya bisa menunggu. Selama menunggu, ia berupa stub, dummy, atau versi sederhana (DEV-8), dan dicatat sebagai utang Planned. | algoritma perhitungan biaya, geolokasi yang menentukan alur |
| **Generic** | kemampuan yang dianggap sudah ada dan tidak perlu diputuskan bersama pemilik; biasanya diambil dari pustaka atau layanan luar ("dianggap sudah ada" di DEV-8). | registrasi, login |

Supporting bisa sangat penting bagi bisnis (cara menghitung harga sering justru pembedanya). Ia Supporting bukan karena kurang penting, tetapi karena bisa **digantikan sementara** sampai Core selesai.

**Kualitas bukan kelas.** Query yang optimal dan keamanan bukan area. Optimisasi dipimpin manusia (GW-13 di [gateway.md](../konsep/gateway.md)). Identitas dan otorisasi belum punya aturan (`TEMUAN.md`, temuan 15).

Dengan ukuran yang sama setiap kali, dua agent berbeda memberi jawaban yang sama.

> Definisi lama (dulu P2) mengikuti subdomain DDD: Core "kalau salah, bisnis kehilangan alasan keberadaannya", Supporting "khas bisnis ini tetapi bukan pembeda", Generic "dimiliki hampir setiap aplikasi". Diganti atas keputusan pemilik (`TEMUAN.md`, temuan 17).

### DEV-4. Pemilik yang memutuskan klasifikasi; agent hanya mengusulkan beserta alasannya

Agent mengusulkan kelas untuk setiap area dan menjelaskan alasannya menurut DEV-3. Ia tidak menganggap usulannya disetujui. Pemilik menerima atau mengubahnya, dan jawaban pemilik adalah klasifikasinya.

Apa yang menjadi tujuan sebuah bisnis hanya diketahui pemiliknya. Kelas yang salah mengirim pekerjaan terdalam ke bagian aplikasi yang salah, dan biayanya baru terlihat belakangan.

### DEV-5. Tulis klasifikasi area di berkas area, di kode

Setiap area bisnis adalah folder di bawah folder use case, `src/usecase/<area>/`, dan punya **satu berkas area yang namanya sama dengan foldernya**: area `loan` punya `src/usecase/loan/loan.ts`. Namanya bukan `area.ts` dan bukan `README.md` (meminjam cara Java: nama konstruktor sama dengan nama kelasnya). Berkas itu hanya berisi **komentar**: bentuk kodenya belum ditetapkan.

- Satu blok JSDoc di awal berkas. Baris pertamanya judul area, lalu alasan klasifikasinya menurut DEV-3 dalam kalimat biasa, lalu satu baris penanda `@Area {"class": "Core"}`. `class` salah satu dari `Core`, `Supporting`, atau `Generic`, persis begitu tulisannya. Penanda `@Area` dibaca explorer dari komentar; ia bukan penanda Skeleto dan tidak menjadikan apa pun komponen (sementara, keputusan pemilik, 2026-12-04; bentuk final belum ditetapkan).
- Keputusan pemilik tentang area itu ditulis di bawah blok, sebagai `// Decision <id> (<asal>): <pertanyaan> => <keputusan>` (UTG-6), dengan pemilik dan tanggalnya. Keputusan yang membentuk beberapa area ditulis **sekali**, di berkas area yang paling berkaitan, dan tempat lain merujuknya dengan `(:<id>)` (UTG-9). Tidak ada dokumen terpisah untuk klasifikasi atau keputusan area.
- Area tanpa use case, misalnya Generic yang dianggap sudah ada (identitas pengguna), tetap ditulis: foldernya hanya berisi berkas areanya.
- Use case ditulis di dalam folder area, bukan langsung di `src/usecase/`.
- Isi draf yang bukan milik satu area punya tempat tetap: **visi aplikasi** ditulis di berkas area Core yang utama, dan **alternatif yang ditolak** ditulis di dalam `// Decision` yang bersangkutan, sebagai bagian alasannya (sesudah `=>`).

```ts
// packages/explorer/example/usecase/loan/loan.ts (excerpt)
/**
 * Peminjaman
 *
 * Meminjamkan buku kepada anggota adalah tujuan aplikasi perpustakaan ini; yang lain ada demi peminjaman.
 *
 * @Area {"class": "Core"}
 */

// Decision 5BATGJ (Recommendation): Berapa lama masa pinjam satu buku? => Empat belas hari sejak disetujui pustakawan. Diputuskan pemilik 2026-12-04.
```

`skeleto-explorer check` menolak folder area tanpa berkas area, dan berkas area yang tidak punya `class` atau yang `class`-nya bukan tepat salah satu dari tiga kelas; use case yang langsung di `src/usecase/` hanya mendapat peringatan. `skeleto-explorer build` menampilkan setiap area, dengan kelas, alasan, keputusan, dan use case-nya, di halaman Areas.

Klasifikasi yang hanya hidup di percakapan hilang bersama percakapannya, dan klasifikasi di dokumen lain berbeda dari kode begitu kode berubah. Berkas yang bernama sama dengan foldernya ditemukan planner, reviewer, dan mesin tanpa diberi tahu, dan keputusan pemilik di dalamnya adalah satu hal yang tidak boleh direka ulang dari ingatan. Daftar use case, entity, dan gateway sengaja tidak ada di sini: kode memilikinya.

### DEV-6. Catat di `docs/GLOSSARY.md` hanya arti bisnis istilah yang tidak jelas dari kode

Glosarium adalah bentuk tertulis dari **ubiquitous language** dalam Domain-Driven Design: satu bahasa yang dipakai sama oleh pemilik, di kode, dan di percakapan. Ia memuat **arti bisnis istilah yang tidak jelas dari kode**, dengan kata-kata pemilik.

| Term | Meaning |
| --- | --- |
| Float | Stock that is counted but not yet on a shelf, because a transfer is still on its way |

- Glosarium **tidak** mendaftar nama entity, use case, gateway, atau area: nama itu dibaca dari kode (folder area dan berkas areanya, DEV-5). Istilah yang artinya jelas dari namanya tidak diberi baris.
- Kata yang punya dua arti di bisnis mendapat satu istilah untuk setiap arti, dengan kata-kata pemilik, sebelum salah satunya dipakai.
- Glosarium diubah ketika bahasanya berubah, dan nama di kode ikut diubah.

Istilah yang artinya hanya ada di kepala pemilik dan ditebak agent menyebar ke setiap berkas yang memakainya. Mengganti nama belakangan lebih mahal daripada sepakat lebih dulu, dan dua nama untuk satu hal menjadi dua entity. Daftar nama yang hanya mengulang kode tidak menambah apa pun, dan pasti basi.

> **Belum diputuskan pemilik.** Dalam DDD, ubiquitous language berlaku di dalam satu **bounded context**, dan kata yang sama boleh berarti lain di context lain. Aturan di atas ("satu kata untuk satu hal") berlaku untuk seluruh aplikasi, lebih ketat dari DDD (`TEMUAN.md`, temuan 16).

### DEV-15. Hasil wawancara dan klasifikasi ditulis sebagai draft plaintext

Wawancara dan klasifikasi area (DEV-1, DEV-3 sampai DEV-5) tetap titik awal, dan menghasilkan **draft** pertama dalam plaintext (markdown boleh): area, kandidat istilah, kandidat entity dan use case, layar yang disebut pemilik, aksi yang tidak punya layar (dipicu cronjob atau scheduler), dan pertanyaan yang belum dijawab. Bentuknya bebas dan tidak diperiksa mesin.

Draft adalah bahan kerja, bukan sumber kebenaran: ia diperbarui oleh hasil prototipe (DEV-16), dan diarsipkan sesudah kerangka (DEV-20). Draft tidak dipertahankan berdampingan dengan kode.

Draft yang tidak boleh ditulis dalam bentuk tetap membuat agent bebas menangkap apa saja yang muncul di wawancara, tanpa memikirkan rumah akhirnya lebih dulu.

### DEV-16. Prototipe di luar Skeleto, dengan batasan minimal agar entity dan use case bisa disimpulkan

Sesudah draft pertama, agent membuat **prototipe** yang dijelajahi pemilik. Prototipe berada di luar Skeleto, dan bentuk, bahasa, serta kerangka kerjanya bebas. Hasil penjelajahan memperbarui draft (DEV-15), dan prototipe serta draft diulang bolak-balik sampai titik jenuh (DEV-18). Agent lalu menyimpulkan entity dan use case dengan membaca dan menganalisis kode prototipe apa adanya, dalam bahasa apa pun, mengusulkannya, dan pemilik yang memutuskan.

Agar penyimpulan itu bisa dilakukan, prototipe hanya dikenai batasan minimal ini:
- Prototipe **hidup di repo aplikasi sejak hari pertama**, bukan berkas yang dibuang, supaya agent bisa membaca kodenya kapan saja.
- Datanya datang dari lapis **repository**. Repository dummy dan repository API adalah **dua implementasi dari satu antarmuka**: prototipe memakai yang dummy, dan aplikasi sungguhan memakai yang API, yang memanggil backend. Pergantiannya hanya memilih implementasi, jadi aplikasi frontend tidak dikerjakan dua kali.
- **Satu metode repository sama dengan satu use case**: nama metode dan nama tipe Request dan Response-nya sama dengan use case yang kelak menanganinya.
- Repository dummy **boleh menjalankan logika bisnis**: batas waktu, perhitungan, perpindahan keadaan, dan penolakan. Logika yang ada di dummy ketika pemilik menyatakan titik jenuh (DEV-18) adalah **aturan yang disepakati**, bukan dugaan: client sudah mencoba prototipe dan menyetujui perilakunya, termasuk aturan yang dijalankan dunia contohnya. Perubahan karena waktu atau cronjob boleh dijalankan logika dummy itu, atau diwakili pemilih skenario.
- Prototipe **tidak diarsipkan** (DEV-20): ia bukan dokumen.

Prototipe tidak menunjukkan semuanya, jadi hasil penyimpulannya tetap ditinjau dan dilengkapi pemilik. Aturan yang dijalankan repository dummy terbaca dari kodenya; kegagalan, aturan, dan keadaan yang tidak dijalankan prototipe dan tidak tampil di layar tidak bisa dibaca darinya, dan menjadi celah (DEV-2, DEV-10).

Tanpa batasan itu, data tertanam di layar dan agent tidak bisa memisahkan operasi bisnis dari tampilan. Tanpa aturan satu metode satu use case, repository dummy tumbuh menjadi bentuk yang dibentuk layar, yang UC-6 larang di backend.

### DEV-17. Batas HTTP ditulis sebagai kerangka controller, bukan dokumen kontrak API

Batas HTTP antara frontend dan backend tidak ditulis sebagai dokumen, tetapi sebagai **kerangka controller REST** di kode, oleh agent modeler dari prototipe frontend. Satu berkas per area, `src/controller/<area>.ts`, berisi satu fungsi biasa yang memasang satu route untuk setiap use case area itu (letak dan bentuk: [controller.md](../konsep/controller.md)). Kerangka itu sudah melakukan semua yang dilakukan controller jadi: mengambil use case, menyusun Request dari isi permintaan, dan memanggil use case. Bentuk permintaan yang belum pasti diteruskan apa adanya dan ditandai `// TechDebt Planned Controller: <alasan>`; selama use case-nya masih kerangka `Planned`, route menjawab 501.

Kontrak use case (Request dan Response) tetap hasil penyimpulan use case (DEV-16); controller menerjemahkan antara permintaan HTTP dan kontrak itu. Frontend adalah pengguna backend, jadi route yang diperlukan prototipe wajib ada.

Prototipe hanya menunjukkan jalur bahagia. Pertanyaan terbuka batas HTTP (bentuk isi dan kode status error, autentikasi dan kepemilikan, idempotensi aksi uang, unggah berkas, paging, kalimat layar) ditulis sebagai `TechDebt <id>` di route yang bersangkutan, dan sebagai `Decision` setelah pemilik menjawab (UTG-1, UTG-6), sehingga masuk antrean viewer. Tidak ada dokumen kontrak API.

Dokumen kontrak yang terpisah dari kode pasti basi, dan pertanyaannya tidak terhitung di antrean. Kerangka yang sudah memanggil use case-nya membuat batas HTTP terlihat dan terhitung sejak awal, dan menjadi controller jadi tanpa ditulis ulang.

### DEV-18. Titik jenuh: setiap layar dan setiap aksinya disepakati

Bolak-balik antara prototipe dan draft berhenti di **titik jenuh**: tidak ada perubahan lagi. Titik jenuh tercapai setelah **setiap layar dan setiap aksinya disepakati**, termasuk aksi yang tidak punya layar (dipicu cronjob atau scheduler). Pemilik yang menyatakannya. Titik jenuh tidak perlu berlama-lama: kesempurnaan tidak dikejar, karena kode menjadi sumber kebenaran sesudahnya dan celah yang tersisa ditulis sebagai celah.

Tanpa titik berhenti, putaran prototipe tidak berujung. Tanpa kesepakatan, kerangka ditulis dari tebakan.

## Yang bisa diperiksa reviewer

Sebagian besar tahap ini disepakati di percakapan dan tidak terlihat di repo. Yang terlihat, dan harus diperiksa reviewer dengan membaca (`REVIEW_CHECKLIST.md` menyebut yang mana):
- `docs/GLOSSARY.md` ada, dengan nama dan di tempat ini, dan tidak ada berkas dokumen hidup lain (DEV-6);
- setiap folder area di `src/usecase/` punya berkas area bernama sama dengan foldernya, dengan judul, alasan, dan `@Area` berkelas salah satu dari tiga kelas (DEV-5; `skeleto-explorer check` menjaga bentuknya);
- `docs/GLOSSARY.md` hanya memuat arti bisnis istilah yang tidak jelas dari kode (DEV-6);
- prototipe memenuhi batasan minimalnya, dan entity serta use case yang diusulkan darinya sudah diputuskan pemilik (DEV-16); setiap area yang punya use case punya `src/controller/<area>.ts`, dan tidak ada dokumen kontrak API (DEV-17).

Aturan lainnya diperiksa bersama pemilik, bukan di kode: wawancara, draft, klasifikasi sebagai keputusan pemilik, dan titik jenuh.
