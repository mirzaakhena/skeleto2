# Proses pengembangan

Urutan membangun aplikasi baru di atas Skeleto, dan apa yang disepakati dengan pemilik sebelum kode ditulis.

## Kapan berlaku

Proses ini berlaku untuk **aplikasi baru, atau bagian besar baru dari aplikasi**. Tidak berlaku untuk setiap perubahan: perubahan pada aplikasi yang sudah ada dimulai dari use case yang disentuhnya.

Skeleto tidak memeriksa aturan apa pun di sini. Aturannya disepakati antara agent dan pemilik, dan hasilnya ditinggalkan agent dalam berkas yang bisa dibaca reviewer.

## Kenapa urutannya menurut area, bukan menurut screen

Aplikasi dirancang dari use case-nya, bukan dari screen-nya (DEV-2): screen hanya petunjuk, dan use case di baliknya yang digali. Prinsip ini berlaku untuk setiap perubahan. Dokumen ini menjawab pertanyaan lain: use case mana yang dibangun lebih dulu. Satu screen mencampur bagian yang sangat penting dengan bagian yang dimiliki setiap aplikasi, sehingga screen tidak bisa diurutkan. Yang bisa diurutkan hanya use case, dan area bisnis tempat use case itu berada. Karena itu urutan di bawah ini menurut area bisnis, dan yang pertama dibangun adalah **Core**.

## Gunung es

Anggap frontend sebagai puncak gunung es: bagian yang dilihat orang, dan bagian kecil dari yang dikerjakan aplikasi. Di bawah permukaan ada bagian yang lebih besar dan lebih rumit. Tidak satu pun terlihat di screen, dan semuanya harus benar supaya screen itu ada gunanya.

Ini pernyataan tentang **letak kerumitan**, bukan tentang **apa yang penting**. Frontend sama pentingnya dengan bagian lain: ia yang ditemui pengguna, dan layak mendapat perhatian yang sama. Yang lebih kecil adalah kerumitan aturannya, sehingga rancangan yang mengikuti screen ke bawah membentuk bagian yang besar menurut bagian yang kecil.

| Di bawah permukaan | Diatur oleh |
| --- | --- |
| Aturan bisnis dan invariant | ENT-1 sampai ENT-3, ENT-9 |
| Validasi dan error | CTL-2, ENT-5, CTL-3 |
| Permintaan yang datang bersamaan | UC-12, GW-6 sampai GW-8, GW-13 |
| Transaksi yang gagal di tengah | WRP-2, WRP-3, GW-5 |
| Efek yang harus menunggu commit | GW-9 sampai GW-11, WRP-4 |
| Nilai tak terduga (jam, id baru) | UC-10, GW-2 |

## Ringkasan

Kode adalah satu-satunya sumber kebenaran (keputusan pemilik, 2026-12-01): dokumen yang mengulang isi kode dibuang, karena ia pasti basi. Proses sebelum kode karena itu berbentuk **draft yang sementara**, bukan dokumen yang dipertahankan berdampingan dengan kode (keputusan pemilik, 2026-12-01).

1. **Wawancara dan klasifikasi area** (Core, Supporting, Generic) menghasilkan draft pertama dalam plaintext (DEV-1, DEV-3 sampai DEV-5, DEV-15).
2. **Mockup** frontend dengan repository dummy dijelajahi bersama pemilik; hasilnya memperbarui draft, dan keduanya diulang bolak-balik (DEV-2, DEV-16, DEV-17).
3. **Titik jenuh**: tidak ada perubahan lagi, setiap layar dan setiap aksinya sudah disepakati (DEV-18).
4. **Kerangka kode**: entity dan kandidat use case ditulis dengan dokumentasi inline, walaupun isinya masih kosong (DEV-19).
5. **Arsip draft**: yang tidak punya rumah di kode dipindahkan ke `docs/AREAS.md` dan `docs/GLOSSARY.md`, lalu draft dipindahkan ke `docs/arsip/` (DEV-20). Mockup tidak diarsipkan.
6. **Kode Core**, satu area satu sesi AI, lalu lapis berikutnya (DEV-7, DEV-11 sampai DEV-14).

| Bagian | Hasil | Aturan |
| --- | --- | --- |
| Wawancara dan klasifikasi | draft plaintext; klasifikasi area | DEV-1, DEV-3 sampai DEV-5, DEV-15 |
| Mockup, bolak-balik dengan draft | aplikasi frontend dengan repository dummy; draft yang diperbarui | DEV-2, DEV-16, DEV-17 |
| Titik jenuh | kesepakatan bahwa draft tidak berubah lagi | DEV-18 |
| Kerangka kode | entity dan kerangka use case dengan dokumentasi inline | DEV-19 |
| Arsip draft | `docs/AREAS.md`, `docs/GLOSSARY.md`, `docs/arsip/` | DEV-5, DEV-6, DEV-9, DEV-20 |
| Kode, Core lebih dulu | kode, tes, penanda utang | DEV-7 sampai DEV-14 |

Peta skenario (DEV-10) dan penanda utang ([utang-teknis.md](utang-teknis.md)) tidak diatur ulang oleh alur ini.

Ada tiga kegiatan yang harus dibedakan:

| Kegiatan | Bersamaan? |
| --- | --- |
| **Menemukan**: calon entity, use case, layar, aksi, celah | ya, bersamaan dan berulang, di draft dan mockup |
| **Memutuskan**: kelas area, istilah resmi, titik jenuh | tidak; pemilik yang memutuskan |
| **Menulis kode** | setelah titik jenuh, menurut DEV-11 dan DEV-13 |

Dokumen hidup, `docs/AREAS.md` dan `docs/GLOSSARY.md` (tanpa berkas ketiga), dan `docs/arsip/` berada di repo **aplikasi**, bukan di repo Skeleto.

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

**Mockup** adalah cara utama mempelajari alur bersama pemilik (DEV-16). Mockup cenderung menarik use case ke arah layar, jadi setiap layar dan setiap aksinya tetap digali menjadi use case seperti di atas, dan UC-6 tetap menjadi penjaganya: Request dan Response dibentuk menurut operasi bisnis, bukan menurut layar. Mockup menunjukkan bentuk interaksi; state, waktu, dan celah yang tidak tampak di layar ditulis di draft (DEV-15).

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

### DEV-5. Catat klasifikasi dan keputusan lintas berkas di `docs/AREAS.md`

`docs/AREAS.md` memuat klasifikasi **semua** area bisnis, Core, Supporting, dan Generic, dan hanya itu ditambah yang tidak punya rumah di kode (lihat di bawah).

| Area | Class | Reason | Decision |
| --- | --- | --- | --- |
| Stock | Core | The business is moving stock between places without losing track of it | Accepted, owner, 2026-02-03 |
| Notifications | Generic | Every application tells its users something | Accepted, owner, 2026-02-03 |

- `Class` salah satu dari `Core`, `Supporting`, atau `Generic`.
- `Reason` alasannya menurut DEV-3, dalam satu baris.
- `Decision` menyebut pemilik dan tanggal keputusannya, serta apakah pemilik menerima atau mengubah usulannya.

Di bawah tabel, `docs/AREAS.md` memuat isi draft yang tidak bisa dibaca dari kode: visi aplikasi, **keputusan lintas berkas** (keputusan pemilik yang membentuk banyak berkas sekaligus, sehingga tidak punya satu tempat di kode), dan alternatif yang ditolak beserta alasannya. Keputusan yang punya tempat di kode ditulis di sana, bukan di sini.

Nama dan letak berkasnya tetap, supaya planner, reviewer, atau pemeriksaan mesin menemukannya tanpa diberi tahu. Planner atau reviewer membacanya untuk mengurutkan dan menimbang pekerjaan, tanpa harus tahu arti Core.

Klasifikasi yang hanya hidup di percakapan hilang bersama percakapannya. Berkas di repo dibaca siapa pun yang merencanakan atau mereview berikutnya, dan keputusan pemilik di dalamnya adalah satu hal yang tidak boleh direka ulang dari ingatan. Daftar use case, entity, dan gateway sengaja tidak ada di sini: kode memilikinya, dan salinannya pasti basi.

### DEV-6. Catat di `docs/GLOSSARY.md` hanya arti bisnis istilah yang tidak jelas dari kode

Glosarium adalah bentuk tertulis dari **ubiquitous language** dalam Domain-Driven Design: satu bahasa yang dipakai sama oleh pemilik, di kode, dan di percakapan. Ia memuat **arti bisnis istilah yang tidak jelas dari kode**, dengan kata-kata pemilik.

| Term | Meaning |
| --- | --- |
| Float | Stock that is counted but not yet on a shelf, because a transfer is still on its way |

- Glosarium **tidak** mendaftar nama entity, use case, gateway, atau area: nama itu dibaca dari kode dan dari `docs/AREAS.md`. Istilah yang artinya jelas dari namanya tidak diberi baris.
- Kata yang punya dua arti di bisnis mendapat satu istilah untuk setiap arti, dengan kata-kata pemilik, sebelum salah satunya dipakai.
- Glosarium diubah ketika bahasanya berubah, dan nama di kode ikut diubah.

Istilah yang artinya hanya ada di kepala pemilik dan ditebak agent menyebar ke setiap berkas yang memakainya. Mengganti nama belakangan lebih mahal daripada sepakat lebih dulu, dan dua nama untuk satu hal menjadi dua entity. Daftar nama yang hanya mengulang kode tidak menambah apa pun, dan pasti basi.

> **Belum diputuskan pemilik.** Dalam DDD, ubiquitous language berlaku di dalam satu **bounded context**, dan kata yang sama boleh berarti lain di context lain. Aturan di atas ("satu kata untuk satu hal") berlaku untuk seluruh aplikasi, lebih ketat dari DDD (`TEMUAN.md`, temuan 16).

### DEV-7. Rancang hanya area Core lebih dulu: use case-nya, entity dasarnya, dan alurnya

Untuk area Core, dan hanya untuk itu, agent menyusun use case, entity dasar, dan alur di antaranya, dengan kata-kata pemilik. Area Supporting dan Generic **tidak dimulai sebelum dibutuhkan**.

Ini mungkin karena use case mengenal gateway hanya lewat kontraknya (UC-9): Core bisa dirancang, dibangun, dan dites sementara apa yang ada di balik gateway belum diputuskan.

Core adalah tempat bisnis berdiri, jadi ia mendapat pemikiran terbanyak dan pertama. Merancang sisanya dalam putaran yang sama menghabiskan tenaga untuk bagian yang dimiliki setiap aplikasi, dan yang bisa berubah setelah Core dikenal.

### DEV-8. Kebutuhan Core dari area lain ditangani dengan salah satu dari tiga cara, dan setiap cara dicatat

| Cara | Artinya | Yang dicatat |
| --- | --- | --- |
| **Stub** | pengganti palsu di balik kontrak gateway; area aslinya dibangun belakangan oleh lapis berikutnya, yang melunasi utangnya | kontrak gateway, apa yang dilakukan stub sebagai pengganti, dan lapis mana yang menggantinya |
| **Dianggap sudah ada** | layanan luar atau pustaka menyediakannya, aplikasi hanya memanggilnya | apa yang dianggap dilakukannya, siapa penyedianya, dan apa yang tidak bisa berjalan tanpanya |
| **Disederhanakan** | versi minimal yang benar-benar berjalan, bukan palsu | apa yang dilakukan dan ditinggalkan versi itu, dan apa yang akan membuatnya tumbuh |

Pemilik menyetujui caranya, dan keputusannya dicatat bersamanya, di samping use case Core yang membutuhkannya. Stub yang meninggalkan utang diberi penanda (lihat [utang-teknis.md](utang-teknis.md)).

Use case Core yang diam-diam bergantung pada sesuatu yang belum dibangun akan salah atau macet. Menyebut caranya membuat ketergantungan itu terlihat, dan menuliskannya membuat pembaca berikutnya bisa membedakan stub yang menunggu lapisnya dari bagian yang terlupa.

### DEV-9. Rancangan Core hidup di kode, bukan di dokumen

Use case, entity, gateway, stub, anggapan, dan penyederhanaan area Core ditulis di kode, lewat kerangka (DEV-19) dan penanda ([utang-teknis.md](utang-teknis.md)), dan dibaca dari sana. Tidak ada dokumen yang mendaftarnya, termasuk `docs/AREAS.md` dan `docs/GLOSSARY.md`. Keputusan pemilik yang membentuk rancangan itu ditulis di tempatnya di kode; yang membentuk banyak berkas sekaligus ditulis di `docs/AREAS.md` (DEV-5).

Daftar yang menyalin kode berbeda dari kode begitu kode berubah pertama kali, dan pembaca tidak bisa tahu yang mana yang benar. Satu sumber, yaitu kode, menghilangkan pertanyaan itu.

### DEV-10. Tulis alur setiap proses bisnis sebagai satu peta skenario di `docs/scenarios/<process>.json`

`<process>` adalah nama proses dalam snake_case, misalnya `stock_transfer`. Berkas petanya adalah `docs/scenarios/<process>.json` (`docs/scenarios/stock_transfer.json`) atau `docs/scenarios/NN-<process>.json` (`docs/scenarios/03-stock_transfer.json`). `NN-`, dua angka dan satu tanda hubung, hanya mengurutkan peta dan bukan bagian dari nama proses: `03-stock_transfer.json` adalah proses `stock_transfer`. Berkas tanpa indeks tetap sah. Peta menggambarkan:
- **state**-nya, situasi yang bisa dialami proses;
- **pilihan** setiap aktor di setiap state, dan state yang dituju setiap pilihan;
- **batas waktu**-nya, apa yang terjadi ketika waktu berlalu dan tidak ada yang bertindak;
- **celah**-nya, pertanyaan tentang proses yang belum dijawab pemilik, masing-masing dengan id tetap.

Yang ditetapkan aturan ini hanya celah. Peta punya array `gaps` di tingkat atas, dan setiap celah adalah objek dengan:
- `id`: `<process>-<n>` saat celah dibuat, dengan `<process>` nama proses peta tempat celah dibuat dan `<n>` sebuah bilangan, misalnya `stock_transfer-3`. Id tidak pernah berubah sesudahnya, juga kalau celahnya pindah ke peta lain; id unik di semua peta aplikasi (tidak harus bernama sesuai berkasnya sekarang) dan tidak pernah dipakai ulang, bahkan setelah celahnya ditutup. Contoh: peta `contract.json` dipecah menjadi `01-pesanan.json` dan `03-terjadwal.json`; celah `contract-11` yang pindah ke `03-terjadwal.json` tetap `contract-11`, sedangkan celah baru di sana bernama `terjadwal-1`. Alasannya, id dirujuk dari catatan keputusan, penanda utang di kode, dan tes celah; id yang berubah memutus semua rujukan itu;
- `question`: pertanyaan terbukanya, dengan kata-kata glosarium;
- `decision`: hanya setelah pemilik menjawab, jawabannya beserta tanggal.

| Field di `gaps` | Nilai |
| --- | --- |
| `id` | `stock_transfer-3` |
| `question` | What happens to a transfer that nobody receives within three days? |
| `decision` | tidak ada sampai pemilik menjawab |

Cara menulis state, pilihan, dan batas waktu mengikuti skema **scenario-explorer** (repo `~/Workspace/scenario-explorer`), alat untuk menulis, menjelajah, dan memeriksa peta. Aturan ini tidak menetapkannya sendiri. Id celah ditetapkan di sini karena pemeriksaan berikutnya, dan penanda utang di kode, harus menemukannya di satu tempat: array `gaps` sebuah berkas di bawah `docs/scenarios/`, berindeks atau tidak.

Agent tidak boleh mengarang aturan bisnis. Kondisi yang hanya diduga ditulis sebagai celah, bukan sebagai cabang.

Alur yang ditulis sebagai prosa menyembunyikan lubangnya: state tanpa jalan keluar, pilihan tanpa aturan, penantian tanpa batas. Menulis setiap state, pilihan, dan batas secara terpisah membuat yang hilang terlihat, dan id yang tidak pernah berubah membuat kode dan review bisa menunjuk ke celah itu dengan tepat.

### DEV-11. Tulis kode hanya setelah titik jenuh, dan tulis Core lebih dulu, sampai tuntas, sebelum lapis lain

Tidak ada kode aplikasi sebelum area bisnis diklasifikasi dan diputuskan (DEV-3 sampai DEV-5) dan titik jenuh tercapai (DEV-18). Mockup (DEV-16) adalah aplikasi frontend yang sudah ada sejak awal, dan bukan kode backend. Lalu kerangka ditulis (DEV-19), dan Core dibangun lebih dulu, sampai tuntas: entity-nya, use case-nya, dan tesnya, sampai berjalan.

Kode yang ditulis sebelum kesepakatan ditulis berdasarkan tebakan, dan harus dibongkar ketika tebakannya salah. Membangun Core lebih dulu membuat bagian tempat bisnis berdiri menjadi bagian yang paling teruji, dan sisanya dibangun di atas sesuatu yang berjalan.

### DEV-12. Bangun area Supporting dan Generic hanya sejauh yang dibutuhkan utang Core yang tercatat

Urutan lapisnya: Core lebih dulu, lalu area Supporting dan Generic. Area Supporting atau Generic dibangun hanya sejauh yang dibutuhkan utang yang dicatat Core, tidak lebih. Setelah Core selesai (DEV-14), daftar utangnya menjadi backlog lapis berikutnya.

Apa pun yang dibutuhkan use case Core dari area lain menjadi stub, anggapan, atau versi sederhana. Jadi utangnya direncanakan, bukan kegagalan: memang begitulah urutan ini bekerja. Membangun area Supporting atau Generic melebihi yang dipakai Core berarti menulis kode sebelum dibutuhkan, dan kode itu yang pertama diganti ketika Core dikenal.

### DEV-13. Di dalam satu area, kerja berputar satu use case setiap kali, dan satu area dikerjakan satu sesi AI

Keputusan pemilik (2026-11-22). Untuk setiap use case di area yang sedang dikerjakan:
1. **Use case:** kontraknya (Request, Response, kontrak gateway yang dibutuhkan) dan alurnya, dari kerangka (DEV-19) dan mockup.
2. **Entity:** fungsi entity yang ditemukan dari alur itu, beserta tesnya.
3. **Gateway dummy** (GW-14) di balik kontrak gateway yang belum punya implementasi asli.
4. **`impl` use case** beserta tesnya dengan fake.

Lalu use case berikutnya di area yang sama, dengan putaran yang sama. Setelah area punya beberapa use case: config dan wrapper yang dibutuhkan, awal aplikasi (`main.ts`) dan satu tes integrasi (KOM-11), dan penanda utang untuk setiap celah dan stub ([utang-teknis.md](utang-teknis.md)).

Use case menunjukkan aturan entity mana yang benar-benar dibutuhkan, sehingga tidak ada fungsi entity yang dibuat "untuk jaga-jaga". Entity tetap ditulis sebelum `impl` use case karena use case memanggilnya, dan reviewer bisa memeriksa aturan bisnis terpisah dari alurnya.

**Satu area, satu sesi AI.** Satu area idealnya dikerjakan oleh satu sesi AI dari awal sampai kerangkanya berjalan. Dua sesi pasti bisa memutuskan hal berbeda tentang entity, nama, atau alur yang sama, dan konflik itu tidak perlu terjadi.

**Kerja paralel** boleh, tetapi harus dipertimbangkan sangat matang sebelum dimulai. Ia baru layak ketika sebagian besar entity sudah terbentuk dan use case Core sudah selesai. Yang paling cocok dikerjakan paralel adalah area Supporting dan Generic, masing-masing oleh sesinya sendiri.

### DEV-14. Kerangka Core dan Core selesai

Ada dua tingkat (keputusan pemilik, 2026-11-22).

**Kerangka Core berjalan** ketika alur aplikasi, state utama, dan peran pengguna yang terlibat sudah ada di kode, skenario positif berjalan, dan beberapa contoh skenario negatif juga berjalan. Pada tingkat ini aplikasi sudah punya kerangka dasarnya.

**Core selesai** ketika tujuan utama aplikasi tercapai, yaitu ketika keduanya terpenuhi:
- setiap langkah jalur utama dan setiap cabang di peta skenarionya punya tes;
- setiap celah di peta itu punya penanda di use case yang bersangkutan, atau keputusan pemilik yang tercatat (field `decision` di celah itu).

Apakah gateway-nya sudah asli bukan bagian dari syarat ini: selama pengembangan, gateway boleh tetap dummy di memori. Dummy yang menggantikan lapis berikutnya adalah utang Planned dan diberi penanda. Dummy yang hanya ada supaya Core bisa dikembangkan dan dites tidak diberi penanda.

"Selesai" harus bisa diperiksa reviewer terhadap berkas. Peta dengan tes untuk setiap cabangnya menunjukkan alurnya berjalan, dan penanda atau keputusan untuk setiap celah menunjukkan setiap pertanyaan terbuka sudah dibiarkan sebagai utang yang terlihat atau sudah dijawab. Mensyaratkan gateway asli akan menghentikan Core pada lapis yang justru dibangun setelahnya.

Penjejak use case di scenario-explorer membantu membuktikannya: ia menjalankan pilihan peta yang bertautan ke use case dan menghitung mana yang jalan, mana yang tidak cocok, dan celah mana yang sudah punya penanda.

### DEV-15. Hasil wawancara dan klasifikasi ditulis sebagai draft plaintext

Wawancara dan klasifikasi area (DEV-1, DEV-3 sampai DEV-5) tetap titik awal, dan menghasilkan **draft** pertama dalam plaintext (markdown boleh): area, kandidat istilah, kandidat entity dan use case, layar yang disebut pemilik, aksi yang tidak punya layar (dipicu cronjob atau scheduler), dan pertanyaan yang belum dijawab. Bentuknya bebas dan tidak diperiksa mesin.

Draft adalah bahan kerja, bukan sumber kebenaran: ia diperbarui oleh hasil mockup (DEV-16), dan diarsipkan sesudah kerangka (DEV-20). Draft tidak dipertahankan berdampingan dengan kode.

Draft yang tidak boleh ditulis dalam bentuk tetap membuat agent bebas menangkap apa saja yang muncul di wawancara, tanpa memikirkan rumah akhirnya lebih dulu.

### DEV-16. Mockup dibuat dengan repository dummy, dan hidup di repo aplikasi sejak hari pertama

Sesudah draft pertama, agent membuat **mockup frontend**, biasanya aplikasi web, yang dijelajahi pemilik. Hasil penjelajahan memperbarui draft (DEV-15), dan mockup serta draft diulang bolak-balik sampai titik jenuh (DEV-18). Aturannya:
- Mockup adalah **aplikasi frontend di repo aplikasi sejak hari pertama**, bukan berkas yang dibuang.
- Datanya datang dari lapis **repository**. Repository dummy dan repository API adalah **dua implementasi dari satu antarmuka**: mockup memakai yang dummy, dan aplikasi sungguhan memakai yang API, yang memanggil backend. Pergantiannya hanya memilih implementasi, jadi aplikasi frontend tidak dikerjakan dua kali.
- **Satu metode repository sama dengan satu use case**: nama metode dan nama tipe Request dan Response-nya sama dengan use case yang kelak menanganinya. Mockup boleh mencatat use case mana yang menangani sebuah aksi.
- Repository dummy **hanya memutar data contoh per skenario**, tanpa logika bisnis. Perubahan karena waktu atau cronjob diwakili pemilih skenario di mockup, bukan logika di dummy.
- Mockup **tidak diarsipkan** (DEV-20): ia bagian aplikasi, bukan dokumen.

Tanpa repository di antaranya, mockup berisi data langsung di layar dan dikerjakan ulang ketika backend ada. Tanpa aturan satu metode satu use case, repository dummy tumbuh menjadi bentuk yang dibentuk layar, yang UC-6 larang di backend.

### DEV-17. Contract type dipakai bersama backend dan frontend lewat `import type`

Request dan Response use case adalah **contract type** antara backend dan frontend. Tipenya tetap ditulis di berkas use case backend, dan frontend mengimpornya dengan `import type`. Yang diimpor hanya **tipe murni**: tipe itu tidak menarik entity atau gateway.

Saat kerangka dibuat (DEV-19), Request dan Response diturunkan dari repository mockup. Sesudah itu tipe di backend menjadi sumber kebenarannya, dan repository mockup mengikutinya.

Dua salinan tipe yang sama berpisah pada perubahan pertama, dan frontend yang mengimpor entity atau gateway menarik isi backend ke dalam bundelnya. Aplikasi yang frontend-nya di repo lain memerlukan paket tipe yang dibangkitkan; bentuknya belum diputuskan pemilik.

### DEV-18. Titik jenuh: setiap layar dan setiap aksinya disepakati

Bolak-balik antara mockup dan draft berhenti di **titik jenuh**: tidak ada perubahan lagi. Titik jenuh tercapai setelah **setiap layar dan setiap aksinya disepakati**, termasuk aksi yang tidak punya layar (dipicu cronjob atau scheduler). Pemilik yang menyatakannya. Titik jenuh tidak perlu berlama-lama: kesempurnaan tidak dikejar, karena kode menjadi sumber kebenaran sesudahnya dan celah yang tersisa ditulis sebagai celah.

Tanpa titik berhenti, putaran mockup tidak berujung. Tanpa kesepakatan, kerangka ditulis dari tebakan.

### DEV-19. Kerangka kode ditulis dengan dokumentasi inline, walaupun isinya masih kosong

Sesudah titik jenuh, agent mengidentifikasi **entity dan kandidat use case**, lalu menulis kerangkanya dengan semua dokumentasi inline (JSDoc dan penanda), walaupun isinya masih kosong. Kerangka use case bertanda `Planned` dan terhitung (UTG-5). Celah, asumsi, dan rekomendasi yang muncul ditulis di tempat yang bersangkutan di kode, menurut aturan penanda di [utang-teknis.md](utang-teknis.md), bukan di dokumen. Request dan Response diturunkan dari repository mockup (DEV-17).

Dokumentasi inline adalah rumah yang tidak basi: ia berubah bersama kodenya. Kerangka yang kosong tetap bisa dibaca, dan dihitung sebagai pekerjaan yang belum selesai.

### DEV-20. Draft diarsipkan ke `docs/arsip/` setelah isinya yang tidak punya rumah dipindahkan

Setelah kerangka ada, sebelum draft diarsipkan, isinya diperiksa: yang tidak punya rumah di kode (visi, klasifikasi area, keputusan lintas berkas, alternatif yang ditolak) dipindahkan lebih dulu ke `docs/AREAS.md` (DEV-5), dan arti istilah yang tidak jelas dari kode ke `docs/GLOSSARY.md` (DEV-6). Lalu **semua dokumen draft dipindahkan ke `docs/arsip/`**, dengan satu dokumen hidup yang kecil saja yang tersisa. Mockup tidak diarsipkan (DEV-16).

Arsip pasti basi, dan itu disengaja: ia bukan sumber kebenaran, dan tidak ada yang boleh menganggapnya begitu. Tidak ada duplikat dari kode, dan tidak ada informasi basi yang tampak resmi.

## Yang bisa diperiksa reviewer

Sebagian besar proses ini disepakati di percakapan dan tidak terlihat di repo. Yang terlihat, dan harus diperiksa reviewer dengan membaca (`REVIEW_CHECKLIST.md` menyebut yang mana):
- `docs/AREAS.md` dan `docs/GLOSSARY.md` ada, dengan nama dan di tempat ini, dan tidak ada berkas dokumen hidup ketiga (DEV-5, DEV-6);
- setiap area bisnis punya baris di `docs/AREAS.md` dengan salah satu dari tiga kelas, alasan, dan keputusan (DEV-5);
- `docs/GLOSSARY.md` hanya memuat arti bisnis istilah yang tidak jelas dari kode, dan tidak ada dokumen yang mendaftar use case, entity, gateway, stub, atau anggapan (DEV-6, DEV-9);
- mockup ada di repo aplikasi dengan repository dummy dan repository API sebagai dua implementasi satu antarmuka, satu metode satu use case, dan frontend mengimpor Request dan Response dengan `import type` (DEV-16, DEV-17);
- draft ada di `docs/arsip/`, tidak berdampingan dengan kode di luar arsip (DEV-20);
- setiap proses bisnis punya berkas di `docs/scenarios/`, masing-masing dengan array `gaps` yang id-nya berbentuk `<process>-<n>` saat dibuat, tetap seumur hidupnya, dan unik di semua berkas (DEV-10);
- syarat Core selesai (DEV-14), dan aturan utang di [utang-teknis.md](utang-teknis.md): setiap celah punya penanda atau keputusan, tidak ada penanda untuk celah yang tidak ada, tidak ada kode usang, dan setiap kerangka use case bertanda `Planned`.

Aturan lainnya diperiksa bersama pemilik, bukan di kode: wawancara, draft, klasifikasi sebagai keputusan pemilik, titik jenuh, penanganan kebutuhan Core, urutan kerja termasuk urutan lapisnya (DEV-12), dan satu area satu sesi AI (DEV-13).
