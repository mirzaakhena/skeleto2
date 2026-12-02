---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201211201, 261201211206]
related: []
touches: [explorer/, docs/, REVIEW_CHECKLIST.md, test/readme.test.ts]
created: 2026-12-01 20:33
---

## Background

Keputusan pemilik (2026-12-01 dan 2026-12-02): backend dan frontend berbagi kontrak use case, yaitu bentuk Request dan Response; kontrak itu harus murni, ditulis dalam bahasa primitif dan tidak pernah membawa entity atau gateway, supaya mudah dikenali dan dipahami kedua belah pihak, apa pun bahasanya (TypeScript, Flutter, dan lainnya). Belum ada yang menjaganya. Tiket ini awalnya juga meminta menemukan kode frontend tanpa konfigurasi dan memeriksa `import type`; itu dibatalkan dan ditunda (khusus TypeScript, dan prototipe bebas bahasa), sehingga yang dikerjakan hanya aturan kontrak murni yang bisa diperiksa dari berkas use case saja. Pemilik menyetujui himpunan yang sah (2026-12-02): sah teks, angka, boolean, daftar, objek sederhana bersarang dari yang sah, dan nilai bernama berupa gabungan teks tertentu; tidak sah entity, gateway, objek bawaan seperti `Date`, `Map`, dan `Set`, kelas apa pun, dan fungsi. Tanggal ditulis sebagai teks berformat ISO. Contoh perpustakaan memakai `Date` di sedikitnya tujuh tipe Request dan Response (mis. `now: Date`, `dueAt: Date`).

## Request

Buat pemeriksaan `check` untuk kontrak murni: tipe Request dan Response sebuah use case hanya memakai bentuk yang sah di atas; yang menarik entity, gateway, `Date`, `Map`, `Set`, kelas, atau fungsi dilaporkan sebagai error dengan menyebut use case, tipe, dan baris. Ubah contoh perpustakaan agar mematuhinya (tanggal menjadi teks ISO, dan use case yang memakainya mengubah teks itu di dalamnya), dan tuliskan aturannya.

## Done when

- [ ] `check` melaporkan sebagai error setiap tipe Request atau Response yang memuat entity, gateway, `Date`, `Map`, `Set`, kelas, atau fungsi, dengan menyebut use case, tipe yang dilanggar, berkas, dan barisnya; himpunan yang sah (teks, angka, boolean, daftar, objek sederhana bersarang, nilai bernama berupa gabungan teks tertentu) tidak dilaporkan.
- [ ] Contoh perpustakaan dipatuhi: semua `Date` di Request dan Response menjadi teks berformat ISO, use case yang memakainya mengubah teks itu menjadi tanggal di dalamnya, `example.expected.json` dibangkitkan ulang, kutipan di dokumen tetap cocok, dan `check` pada contoh tetap nol error.
- [ ] Ada tes untuk tiap pelanggaran (entity, gateway, `Date`, `Map`, `Set`, kelas, fungsi) pada contoh yang sengaja dirusak, dan tes bahwa bentuk yang sah lolos.
- [ ] Aturan tertulis di `docs/` dan `REVIEW_CHECKLIST.md` dengan tingkat Mesin dan menunjuk temuan `check`, dalam kata-kata mandiri (kenapa kontrak harus murni, apa yang sah, bagaimana menulis tanggal), tanpa menyebut `import type` atau TypeScript sebagai syarat; tes `readme` dan nomor aturan mengikuti.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus di akar.

## Out of scope

Menemukan kode frontend dan memeriksa impor frontend (ditunda); pembangkit kontrak atau spesifikasi API untuk bahasa lain.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] How is the frontend found without configuration? Options: (a) every .ts/.tsx file under the nearest package.json root, outside the scanned directory, that imports a use case file; (b) one allowed configuration key. Recommended: (a); the half that needs no frontend (Request/Response types must not pull in entity or gateway) is checked on the use case files alone.
  → Narrowed (owner, 2026-12-02): only the pure-contract rule is built; finding the frontend without configuration is dropped (deferred). In the owner's words: 'kontrak murni. Idealnya semua payload harus dalam bahasa primitive bukan membawa entity sehingga bisa mudah dikenali dan dipahami oleh kedua belah pihak, backend dan frontend.' So Request and Response payloads are expressed in primitive terms and never carry an entity (or a gateway). What exactly counts as primitive (for example Date) is being settled with the owner. (owner, 2026-12-02)

## Decisions
- Allowed set approved (owner, 2026-12-02): text, number, boolean, lists, nested plain objects of allowed values, and named value types (unions of certain strings); not allowed: entity, gateway, Date, Map, Set, any class, function. Dates are written as ISO text.
