---
type: feature
priority: high
lane: standard
labels: []
blocked_by: [261204104801]
related: [261204091902]
touches: [docs/proses/tahap-depan.md, docs/proses/pengembangan.md, docs/README.md, docs/teknis/komponen.md, docs/konsep/use-case.md, README.md, REVIEW_CHECKLIST.md, agents/modeler.md, skills/skeleto/SKILL.md, skills/discovery/SKILL.md, packages/explorer/src/read.ts, packages/explorer/src/type.ts, packages/explorer/src/check, packages/explorer/src/view, packages/explorer/example, packages/explorer/test, test/readme.test.ts, test/agent-modeler.test.ts, TEMUAN.md]
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Sekarang klasifikasi area (Core, Supporting, Generic) beserta alasannya disimpan di dokumen terpisah di repo aplikasi (DEV-5), dan agent modeler menyerahkannya sebagai dokumen. Pemilik memutuskan area hidup di kode:
- Setiap folder area di bawah folder use case punya satu berkas bernama sama dengan foldernya, meminjam cara Java (nama konstruktor sama dengan nama kelas): area `contract` punya berkas `contract.ts` di foldernya. Bukan `area.ts` dan bukan `README.md`.
- Untuk sekarang isinya komentar saja: klasifikasi, alasannya, dan keputusan pemilik. Bentuk kodenya belum dibayangkan pemilik.
- Area ditampilkan di viewer.
- Kasus tepi: area tanpa use case (misalnya Identity, Generic, dianggap sudah ada) menjadi folder yang hanya berisi berkas area itu.

## Request

Klasifikasi area dan alasannya ditulis di kode, satu berkas per folder area, menggantikan dokumen klasifikasi area; viewer menampilkannya; aturan, skill, dan agent modeler mengikutinya.

## Done when

- [ ] (owner) Kalimat aturan baru tentang berkas area (nama, letak, isi komentar, kasus area tanpa use case) disetujui pemilik.
- [ ] Aturan klasifikasi area di dokumen praktik menunjuk berkas area di kode, bukan dokumen terpisah; rujukan ke dokumen klasifikasi lama diselaraskan.
- [ ] Agent modeler dan skill tahap depan menyerahkan klasifikasi sebagai berkas area, bukan dokumen.
- [ ] Viewer menampilkan setiap area dengan klasifikasi dan alasannya, termasuk area tanpa use case.
- [ ] Explorer memeriksa bentuk berkas area bila aturannya bisa dijaga mesin (misalnya folder area tanpa berkas area), dengan tes.
- [ ] Keputusan tercatat di TEMUAN.md; skill `skeleto` mengetahuinya.

## Out of scope

Bentuk kode area selain komentar (belum dibayangkan pemilik).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] How does the viewer read the class from an area file that holds 'comments only'? Options: (a) one JSDoc block at the top of the file: first line the area title, then the reason in prose, then a marker line '@Area {"class": "Core"}' (the same marker-with-JSON form as KOM-13/KOM-14), owner decisions written as the existing '// Decision <id> (...)' form (UTG-6); (b) plain line comments with fixed prefixes ('// Class: Core', '// Why: ...'). Recommended: (a), it reuses the marker reading explorer already has, and stays comments only (no code).
  → Saya tidak setuju penggunaan @Area. Saya tidak mau introduce decorator baru apalagi ini bukan kode. Pakai komentar biasa saja. Tapi saya juga mempertimbangkan yang kamu bilang 'explorer bisa menemukannya dengan lebih mudah', sehingga untuk sementara ini, OK lah. (Dicatat: opsi (a) @Area dipakai sementara, atas keberatan pemilik; aturan harus menyebutnya sementara dan tidak menjadikannya penanda Skeleto.) (owner, 2026-12-04)
- Q2 [answered] docs/AREAS.md today also holds owner decisions that span several files (DEV-5). With the document gone, where do those go? Options: (a) in the area file of the area they concern, and a decision touching several areas is written once in one area file and cited elsewhere by its id '(:<id>)' (UTG-9); (b) keep a small root document only for cross-area decisions. Recommended: (a), it meets 'zero separate documents'.
  → setuju (opsi a: ditulis sekali di berkas area yang paling berkaitan sebagai // Decision <id>, tempat lain merujuk (:<id>); tidak ada dokumen terpisah) (owner, 2026-12-04)
- Q3 [answered] Which mistakes does check report, and as error or warning? Recommended errors: a folder under src/usecase/ without a file named like the folder; an area file whose class is missing or not exactly Core, Supporting or Generic. Recommended warning: a use case file directly in src/usecase/ (not inside an area folder), because KOM-8 already asks for src/usecase/<area>/. Confirm, or say which should be errors or left alone.
  → setuju (error: folder area tanpa berkas area, klasifikasi hilang atau bukan tepat Core/Supporting/Generic; peringatan: use case langsung di src/usecase/) (owner, 2026-12-04)
- Q4 [answered] explorer/example (the library example the modeler copies from) keeps its use cases flat in usecase/ without area folders. Options: (a) move them into area folders (e.g. loan, fine, reservation) with an area file each, and update the explorer tests that cite the old paths; (b) leave the library flat and test area files on a small new fixture only. Recommended: (a), so the example the modeler copies shows the rule and the viewer demo shows areas, including one area without use cases.
  → setuju dengan saranmu (opsi a: contoh perpustakaan dipindah ke folder area dengan berkas area masing-masing, termasuk satu area tanpa use case; kutipan dokumen diperbarui di tiket yang sama) (owner, 2026-12-04)
- Q5 [answered] How is the area shown in the viewer? Recommended: a new top-bar page 'Areas' listing each area with its class, reason, decisions and its use cases (an area without use cases shows 'no use cases, assumed to exist'), plus the area's class shown on each use case page. Alternative: only a column on existing pages.
  → setuju (halaman Areas baru di bilah atas: klasifikasi, alasan, keputusan, use case; area tanpa use case tampil 'belum ada use case, dianggap sudah ada'; klasifikasi area juga di halaman use case) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] The decision goes in a new section appended at the end of TEMUAN.md, numbered with the next free number when the ticket merges (renumbered on rebase if a sibling landed first).
  Why: TEMUAN.md sections are numbered in order (last is 23) and several tickets of this batch append one; the merge queue settles order
  If wrong: Renumber the section
- A2 [unseen] The area name is the folder name under src/usecase/ and the area file is src/usecase/<area>/<area>.ts; a comment-only area file is a valid module for Skeleto (no components, nothing to bind).
  Why: The ticket fixes the name; KOM-8 fixes src/usecase/<area>/; Skeleto ignores files without components
  If wrong: Rename the files
- A3 [unseen] If the library example moves into area folders, every docs/ excerpt that cites explorer/example/usecase/<file>.ts (e.g. utang-teknis.md UTG-1 cites approve_loan.ts) and agents/modeler.md are updated to the new paths in the same ticket.
  Why: test/readme.test.ts requires excerpts to match a real file at the cited path
  If wrong: Revert the move

## Decisions
- Lane standard: explorer reads a new file kind and gains a check and a viewer page; rules and agent text change too
- Not solo, no blocker: runs beside 261204091903, 261204091904 and 261204091908; shared files (komponen.md table, README example, TEMUAN, skill, modeler) are settled by the merge queue
- Explorer paths in this ticket's text (explorer/...) mean packages/explorer/... once 261204104801 has landed; this ticket waits for it
- 2026-12-04 moved to todo: Owner approved wave 1 (2026-12-04)
