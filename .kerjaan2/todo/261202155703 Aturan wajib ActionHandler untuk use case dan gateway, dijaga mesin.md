---
type: task
priority: high
lane: standard
labels: []
blocked_by: []
related: [261201203304]
touches: [docs/, REVIEW_CHECKLIST.md, explorer/src/check, explorer/src/contract.ts, explorer/test, agents/modeler.md, skills/skeleto/SKILL.md, test/readme.test.ts]
created: 2026-12-02 15:57
---

## Background

`ActionHandler` adalah building block paling penting di Skeleto, dan pemilik menetapkan (2026-12-02) bahwa setiap use case dan gateway WAJIB memakainya dan bentuk buatan sendiri dilarang keras. Saat ini aturan itu hanya tersirat di `docs/teknis/action.md` (sebagai ciri bersama), tidak punya nomor atau baris di `REVIEW_CHECKLIST.md`, tidak disebut di skill `skeleto` atau agent `modeler`, dan tidak dijaga mesin (inti hanya membaca nama tipe kembalian; `check` tidak menyebut `ActionHandler`). Aturan kontrak murni (UC-21) juga hanya membaca tipe bernama `<UseCase>Request` dan `<UseCase>Response`, sehingga payload bernama lain lolos tanpa pesan. Contoh perpustakaan dibenahi lebih dulu oleh dua tiket sebelumnya, agar `check` tidak menolak contohnya sendiri.

## Request

Tuliskan aturan bernomor yang tegas dan tingkat Mesin: setiap fungsi `@UseCase` dan `@Gateway` mengembalikan tipe yang merupakan alias `ActionHandler<Request, Response>`, dan bentuk lain dilarang. Buat `check` melaporkan setiap pelanggaran sebagai error, dan jadikan aturan kontrak murni membaca dua isian `ActionHandler` itu sehingga tidak ada payload yang terlewat karena namanya. Cantumkan aturan itu di skill `skeleto` dan agent `modeler`.

## Done when

- [ ] Aturan bernomor baru (Wajib, Mesin; nomor berikutnya yang bebas, nomor lama tidak dipakai ulang) tertulis di `docs/` dan `REVIEW_CHECKLIST.md`: fungsi `@UseCase` dan `@Gateway` mengembalikan tipe yang alias `ActionHandler<Request, Response>`, dan bentuk lain (fungsi biasa, objek dengan banyak metode, tipe inline, alias ke tipe lain) dilarang, dengan alasan dalam kata biasa. Kalimat serupa yang sudah ada (mis. "tipe kontraknya alias dari `ActionHandler`" di `docs/teknis/action.md`) digabungkan dan menunjuk aturan baru, tidak ditulis dua kali; tes `readme` dan penomoran mengikuti.
- [ ] `check` melaporkan sebagai error setiap `@UseCase` dan `@Gateway` yang tipe kembaliannya bukan alias `ActionHandler<Request, Response>` dengan dua argumen, menyebut komponen, tipe yang dipakai, berkas, dan baris, di berkas pemeriksaan sendiri di `explorer/src/check/`; contoh perpustakaan (semua use case `ActionHandler` dengan `(ctx, request)`, sebelas gateway satu fungsi) lolos dengan nol error.
- [ ] Aturan kontrak murni (UC-21) dan pembaca kontrak (`explorer/src/contract.ts`) membaca Request dan Response dari dua argumen `ActionHandler` pada deklarasi use case, bukan dari nama `<UseCase>Request` dan `<UseCase>Response`, sehingga payload bernama lain (mis. `FooInput`) tetap diperiksa; teks UC-21 (kalimat tentang nama tipe) disesuaikan; ada tes untuk use case dengan tipe bernama bebas yang melanggar dan yang lolos.
- [ ] Ada tes untuk setiap pelanggaran (use case berbentuk fungsi biasa, gateway berbentuk objek dengan banyak metode, alias bukan `ActionHandler`, tipe inline) pada contoh yang sengaja dirusak; fixture tes `check` yang sudah ada yang memakai bentuk lama diubah ke `ActionHandler` supaya tidak gagal karena aturan baru.
- [ ] Skill `skeleto` dan agent `modeler` menyebut aturan ini (pengingat dengan nomor aturan, tanpa menyalin isinya); `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Menegakkan aturan ini di inti Skeleto saat startup (perubahan inti butuh keputusan pemilik tersendiri); `skeleto-lab`.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Owner decision (2026-12-02): the core Skeleto also refuses non-ActionHandler at startup (ticket 261202161801); this explorer 'check' rule stays as the second layer and as the machine-checked rule in docs.
- Blockers landed (155701, 155702). Done-when amended to landed shapes: gateways are single-function ActionHandler, contracts read from the two ActionHandler arguments in explorer/src/contract.ts, existing duplicate sentence in action.md merged; goes first in the queue
