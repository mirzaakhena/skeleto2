---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261204104801]
related: [261204091905, 261204091908]
touches: [docs/proses/pengembangan.md, docs/README.md, REVIEW_CHECKLIST.md, skills/skeleto/SKILL.md, TEMUAN.md, agents/modeler.md, packages/explorer/src, packages/explorer/test]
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

Aturan proses menetapkan urutan pengerjaan use case menurut fase (Core query, Core command, Supporting query, Supporting command, Generic), query menurut area lalu nama di dalam fase, dengan command Core mengikuti peta state, dummy bertanda utang untuk yang belum diputuskan, dan data contoh prototipe sebagai seed gateway memori.

## Done when

- [ ] (owner) Kalimat aturan urutan pengerjaan, termasuk aturan seed dari data contoh prototipe, disetujui pemilik.
- [ ] Aturannya tertulis di dokumen proses, dengan cara menentukan query atau command dari kode dan urutan di dalam fase yang bisa diulang (query menurut area lalu nama; command menurut peta keadaan); skor kompleksitas tidak dipakai untuk urutan.
- [ ] Skill `skeleto` memandu agent mengikuti urutan itu.
- [ ] Agent modeler menulis penanda transaksi di kerangka pada setiap use case yang mengubah data, dengan bukti dari prototipe, sehingga query dan command terbaca sejak kerangka pertama.
- [ ] Pemeriksaan explorer memberi peringatan untuk use case bertanda transaksi yang hanya memanggil gateway baca, dengan tes.
- [ ] Keputusan tercatat di TEMUAN.md.

## Out of scope

Halaman viewer yang menampilkan urutan ini (tiket halaman rencana dan kemajuan).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] How is 'query' decided from code? The ticket says: a use case that only calls gateways of kind read. TEMUAN 22 says: no @Transaction means query, and check already refuses a use case without @Transaction that depends on a write or effect gateway (261202154301), so the two agree except for a use case with @Transaction and only read gateways. Recommended: by gateway kinds as the ticket says (a use case with no gateway at all is a query), and the rule notes that @Transaction on such a use case does not make it a command.
  → Setuju. Pakai @Transaction saja. (Usulan yang disetujui, setelah pemilik menunjukkan bahwa kerangka belum punya gateway: query atau command dibaca dari @Transaction; modeler menulis @Transaction di kerangka pada use case yang mengubah data, dengan bukti prototipe; setelah gateway ada, check memeriksa: tanpa @Transaction tetapi gateway write/effect sudah error, dan @Transaction dengan gateway read saja menjadi peringatan baru.) (owner, 2026-12-04)
- Q2 [answered] What is the repeatable measure of 'easy'? Recommended: the complexity score explorer already computes (explorer/src/complexity.ts, shown on the Complexity page), lowest first, ties by use case name. Alternative: a new measure.
  → Skor kompleksitas tidak bisa dipakai: skor baru ada setelah kode terintegrasi dengan gateway dan entity. Query dulu, karena query biasanya sederhana (paging, filter, sort). Pilihan 1: Core tetap lebih dulu (Core query, Core command, Supporting query, Supporting command, Generic). Di dalam fase query tidak ada ukuran mudah: urut menurut area lalu nama use case. Command menurut peta keadaan (lihat Q3). Skor kompleksitas tidak dipakai untuk urutan, hanya informasi di halaman Complexity. (owner, 2026-12-04)
- Q3 [answered] Inside Core command, the ticket gives two orders: easy to hard, and the state map (birth, main path, branches). Which wins, and how is 'main path' read from code? Recommended: state map first (births, then transitions along the order the @State type lists its members, then the rest as branches), complexity score only as a tie-break; for a use case touching no state, by score. Alternative: score first, state map only among equal scores.
  → saya setuju saranmu (command Core: kelahiran dari null, lalu jalur utama main:true menurut urutan anggota @State, lalu cabang, lalu command tanpa transitions; seri menurut area lalu nama). Dan untuk beberapa bagian yang memang perlu data tambahan yang belum dibuat, misal perlu google street address yang belum siap, maka bisa pakai data dummy yang diberi tanda TechDebt. (owner, 2026-12-04)
- Q4 [answered] Generic: one phase, or also query before command like Core and Supporting? Recommended: Generic query, then Generic command, by the same rules, so there is one rule for every class. Alternative: Generic as one phase ordered by score only.
  → ya dipecah juga (Generic query lalu Generic command, aturan yang sama seperti Core dan Supporting) (owner, 2026-12-04)
- Q5 [answered] Where does the seed from the prototype's sample data live, and in what form? Recommended: in the in-memory gateway implementation of each entity (src/gateway/memory/<entity snake>.ts), as a named constant the gateway starts from, copied from the prototype's sample world with the prototype file and line cited in its JSDoc; tests that need different data pass their own. Alternative: a separate seed file per entity under src/gateway/memory/ or under test/.
  → ya saya setuju (seed sebagai konstanta bernama di berkas gateway memori setiap entity, disalin dari data contoh prototipe, JSDoc menyebut berkas dan baris asalnya; tes yang butuh data lain memberi datanya sendiri) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] The decision goes in a new section appended at the end of TEMUAN.md, numbered with the next free number when the ticket merges (renumbered on rebase if a sibling landed first).
  Why: TEMUAN.md sections are numbered in order (last is 23) and several tickets of this batch append one; the merge queue settles order
  If wrong: Renumber the section
- A2 [unseen] New process rules take the next free DEV number after DEV-20, skipping DEV-21, which docs/README.md says was retired and is never reused (so DEV-22 onward), and are written in docs/proses/pengembangan.md with a line in the docs/README.md map and REVIEW_CHECKLIST.md.
  Why: docs/README.md line 147 retires DEV-21
  If wrong: Renumber

## Decisions
- Lane standard: process rule text and skill only; a lower lane is the owner's call (k2 refused light without the owner's word)
- No blocker: rule text only; 261204091905 waits for it
- Explorer paths in this ticket's text (explorer/...) mean packages/explorer/... once 261204104801 has landed; this ticket waits for it
- 2026-12-04 moved to todo: Owner approved wave 1 (2026-12-04)
