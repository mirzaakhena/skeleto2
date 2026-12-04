# Controller

## Definisi

**Controller** adalah pintu masuk aplikasi: kode yang menerima permintaan dari luar lalu memanggil use case. Contohnya handler HTTP, job terjadwal, konsumen antrean, perintah CLI, dan tes.

Nama "controller" dipakai mulai 2026-11-21 (keputusan pemilik); sebelumnya disebut **caller**.

Controller bukan komponen Skeleto. Ia tidak berpenanda dan tidak masuk container. Ia mengambil use case dari container satu kali saat aplikasi dimulai, lalu memanggilnya sebagai fungsi biasa.

## Kenapa ada

Use case yang sama dipanggil lewat HTTP, oleh job terjadwal, dari antrean, dan oleh tes. Setiap jalur masuk punya urusannya sendiri: bentuk input yang datang, cara menjawab, kode status, pesan untuk pengguna. Controller menampung urusan itu supaya use case dan entity tidak pernah tahu siapa yang memanggil.

## Tempatnya dalam pemisahan logika dan infrastruktur

Controller adalah **infrastruktur di sisi masuk**, sedangkan gateway adalah infrastruktur di sisi keluar. Controller tidak memegang aturan bisnis. Ia memeriksa **bentuk** input, bukan **aturan** bisnisnya.

## Struktur

```ts
// main.ts (excerpt)
const stockTransfer: StockTransfer = container.get("StockTransfer")!.getInstance();
console.log(await stockTransfer(newContext(), { from: "north", to: "south", units: 3 }));
```

```ts
// main.ts (excerpt)
// The caller translates the kind of a business error into what its own users understand.
const answers = { validation: "rejected", not_found: "unknown", conflict: "refused", tech_debt: "not available yet" } satisfies Record<BusinessErrorKind, string>;
```

## Nama dan berkas

| Apa | Berkas |
| --- | --- |
| Awal aplikasi, yang menyalakan Skeleto dan menyerahkan use case ke controller | `main.ts` di akar proyek |
| Satu tes integrasi yang menyalakan Skeleto | `main.test.ts` di akar proyek (KOM-8) |

Controller HTTP (semuanya REST) ditulis sebagai **kerangka sejak awal**, bersama kerangka entity dan use case, oleh agent modeler: implementasinya boleh masih kosong, tetapi ia sudah memanggil use case-nya. Kerangka ini menggantikan dokumen kontrak API. Dokumentasinya satu dengan kodenya: pertanyaan terbuka tentang batas HTTP (bentuk dan kode status error, autentikasi dan kepemilikan, idempotensi aksi uang, unggah berkas, paging, kalimat layar) ditulis sebagai `TechDebt` atau `Decision` di controller, sehingga masuk antrean viewer.

| Apa | Aturannya |
| --- | --- |
| Letak dan nama | `src/controller/<area>.ts`: satu berkas per area, berisi satu fungsi biasa yang memasang semua route area itu; use case dari semua area tidak dicampur dalam satu berkas |
| Bentuk | fungsi biasa tanpa penanda Skeleto, bukan komponen; menerima router dan use case yang sudah diambil dari container (CTL-5); `main.ts` memasang semuanya |
| Route | GET untuk use case query, POST untuk command (tanda `@Transaction`); path `/<area>/<use case kebab>` (contoh `POST /contract/contract-accept`); path yang sudah dipanggil prototipe menang; ini hanya bawaan kerangka |
| Paket | `skeleto-express` di `packages/express`, di luar inti: satu fungsi `mount` yang memasang satu route, memanggil use case, menjawab Response sebagai JSON 200, dan menerjemahkan jenis error bisnis ke kode status (`validation` 400, `not_found` 404, `conflict` 409, `tech_debt` 501, selain itu 500; bisa ditimpa per route). Bentuk isi error tetap pertanyaan terbuka yang dibawa controller sebagai `TechDebt` |
| Contoh yang menyala | `packages/express/example`, dinyalakan Skeleto dan dites lewat HTTP |

Controller pendengar event (consumer), OpenAPI, dan kerangka kerja selain Express belum diputuskan. Daftar controller di explorer ditunda.

## Aturan wajib

### CTL-1. Controller membuat context dan hanya memanggil use case, tidak pernah gateway

Controller yang memanggil gateway melewati setiap aturan bisnis dan setiap wrapper use case: tanpa transaksi, tanpa audit, tanpa pemeriksaan. Use case adalah seluruh yang ditawarkan aplikasi ke luar.

### CTL-2. Controller memeriksa bentuk input; aturan bisnis diperiksa entity

Ini dua pertanyaan berbeda. Apakah input berbentuk benar (bilangan di tempat bilangan, field wajib ada) bergantung pada cara input itu datang, dan hanya controller yang tahu. Apakah operasinya boleh (stok cukup, id tidak kosong) adalah pertanyaan bisnis, dan harus dijawab sama untuk setiap controller, jadi tempatnya di entity. Use case menerima Request yang sudah bertipe.

### CTL-3. Controller menerjemahkan error bisnis; entity dan use case tidak pernah menyebut transport

Use case yang berbicara tentang kode status hanya melayani satu jenis controller. Setiap controller mengubah jenis error ([entity.md](entity.md), ENT-5) menjadi jawabannya sendiri.

Untuk `tech_debt`, controller menjawab "belum tersedia", berbeda dari tiga jenis lainnya. Tiga jenis lainnya menyatakan aturan sudah diterapkan, dan mengulang panggilan yang sama tidak mengubah apa pun sampai input atau keadaannya berubah. `tech_debt` menyatakan operasinya akan ada setelah bisnis memutuskan. Controller tidak boleh menyajikannya sebagai kesalahan pengguna, sebagai sesuatu yang tidak ada, atau sebagai keadaan yang cukup ditunggu.

### CTL-4. Satu screen boleh memanggil banyak use case, dan satu use case boleh melayani banyak controller

Screen yang menampilkan stok dan menawarkan pemindahan butuh setidaknya dua use case, dan pemindahan juga diminta job dan tes. Memasangkan setiap screen dengan satu use case akan menduplikasi aturan per pemanggil, atau mengikat use case ke screen pertama yang membutuhkannya. Screen yang use case-nya belum semua dibangun sengaja belum lengkap, bukan rusak.

### CTL-5. Instance diambil dari container satu kali, saat aplikasi dimulai, dan hanya oleh awal aplikasi

Awal aplikasi mengambil setiap use case yang dibutuhkannya sekali, dengan tipenya, lalu menyerahkan fungsi bertipe itu ke controller. Tidak ada komponen yang membaca container, dan tidak ada yang membacanya per panggilan.

Container dicari dengan string dan mengembalikan instance tanpa tipe. Melakukannya sekali, di satu tempat, mengubah nama yang salah menjadi kegagalan saat startup, bukan di panggilan pertama yang membutuhkannya. Komponen yang membaca container akan menyembunyikan dependency yang tidak bisa dilihat atau diurutkan Skeleto.

## Aturan opsional

### CTL-6. Tampilan yang butuh data yang dikumpulkan untuk satu screen dilayani di sisi controller, atau oleh use case query tersendiri, bukan dengan mengubah use case yang sudah ada

Membengkokkan use case yang sudah ada supaya memberi satu screen data yang diinginkannya memasukkan bentuk screen ke kontrak setiap pemanggil lain (UC-6). Mengumpulkan data di sisi controller, dari use case yang sudah ada, membiarkan use case itu apa adanya. Kalau pengumpulan itu sendiri pertanyaan bisnis yang ditanyakan lebih dari satu pemanggil, ia menjadi use case query tersendiri.

## Hubungan dengan komponen lain

| Dengan | Hubungannya |
| --- | --- |
| Use case | satu-satunya yang dipanggil controller |
| Gateway | tidak pernah dipanggil langsung |
| Entity | tidak disentuh; controller menerima Response use case |
| Context | dibuat controller dengan `newContext()`, beserta apa yang mengenali panggilan, misalnya trace id |
| Container | dibaca sekali oleh awal aplikasi (CTL-5) |
| Skeleto | tidak mengenal controller |
| Kontrak API | tidak lagi dokumen terpisah: kerangka controller adalah kontrak batas HTTP, dan controller menerjemahkan antara batas itu dan kontrak use case |

## Status implementasi

Controller tidak terpengaruh jenis bawaan `@UseCase` dan `@Gateway`. Belum diputuskan apakah Skeleto kelak akan mengenal controller. Semua aturan di sini dijaga reviewer.
