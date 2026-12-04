---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261204104801]
related: [261204091902, 261204091904]
touches: [docs/konsep/gateway.md, docs/konsep/use-case.md, docs/proses/utang-teknis.md, docs/README.md, REVIEW_CHECKLIST.md, skills/skeleto/SKILL.md, agents/modeler.md, TEMUAN.md]
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik memutuskan bahwa notifikasi sebagian ada di Core, tetapi ditandai TechDebt dulu. Selama menulis kode, agent harus tahu bahwa nanti perlu memanggil notifikasi. Usulan bentuk yang disepakati: use case memanggil gateway `kind` "effect" (misalnya `PublishContractEvent`) sejak awal, implementasi pertamanya kosong dan bertanda TechDebt. Ini memudahkan evolusi ke arsitektur event-driven bila nanti diputuskan: implementasi gateway diganti outbox atau broker, ditambah controller pendengar (consumer) yang memanggil use case notifikasi; use case-nya tidak berubah.

## Request

Aturan dan skill menetapkan bahwa use case yang kelak memicu notifikasi memanggil gateway effect sejak awal, dengan implementasi pertama kosong bertanda utang, sehingga beralih ke event-driven kelak tidak mengubah use case.

## Done when

- [ ] (owner) Kalimat aturan tentang notifikasi lewat gateway effect bertanda utang disetujui pemilik.
- [ ] Aturannya tertulis di dokumen konsep gateway atau use case, dengan contoh, dan menjelaskan jalur evolusinya ke outbox atau broker.
- [ ] Skill `skeleto` mengetahuinya: agent yang membangun use case yang memicu notifikasi menulis panggilan gateway effect-nya, dengan implementasi kosong bertanda utang terencana.
- [ ] Agent modeler menulis tanda utang terencana notifikasi (siapa diberi tahu tentang apa) di kerangka use case yang prototipenya menampilkan notifikasi, dengan bukti berkas dan baris, tanpa menulis gateway.
- [ ] Bentuk gateway notifikasi (satu per entity) tertulis sebagai bawaan yang disarankan, bukan keharusan yang diperiksa mesin.
- [ ] Keputusan tercatat di TEMUAN.md.

## Out of scope

Memilih broker atau outbox; membangun controller pendengar.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] Which debt form marks the empty first implementation of the effect gateway? UTG-1 has three: gap '// TechDebt <id>: <question>', '// TechDebt Planned <layer>: <reason>', '// TechDebt Shortcut: <reason>'. Recommended: '// TechDebt Planned Notifications: <what is not sent yet>' on the empty implementation (the layer that pays it is notifications, and UTG-1 already uses Notifications as its layer example); a gap with an id only where the owner has not decided whether a notification is sent at all.
  → setuju (// TechDebt Planned Notifications: <apa yang belum dikirim> pada implementasi kosong; celah dengan id bila belum diputuskan apakah notifikasi dikirim) (owner, 2026-12-04)
- Q2 [answered] One effect gateway per what? Options: (a) one per entity, 'Publish<Entity>Event', taking the event name and the entity id, called once after each state move that notifies someone; (b) one per notification, e.g. 'NotifyContractAccepted'. Recommended: (a), as the ticket's example 'PublishContractEvent'; it matches the later swap to an outbox or broker (one topic per entity) and keeps the gateway list short.
  → Oke saya paham. Pilihan saya 'satu per entity'. (Konteks: pemilik setuju bentuk gateway notifikasi adalah keputusan rancangan aplikasi yang bisa diubah saat pengembangan; aturan menulis satu gateway effect per entity, Publish<Entity>Event, sebagai bawaan yang disarankan, bukan keharusan yang diperiksa mesin.) (owner, 2026-12-04)
- Q3 [answered] Which use cases does the modeler give the effect call? Recommended: those whose prototype shows a notification to someone other than the actor (push, inbox, email, SMS screen or dummy call), each with the prototype file and line as evidence in its report; where it is unclear, no call and a gap '// TechDebt <id>: Is <actor> notified when ...?'. Alternative: every command that moves a state.
  → Menurut saya sudah cukup aman: agent modeler menandai di kerangka di mana notifikasi dibutuhkan. (Modeler tidak menulis gateway; ia menulis // TechDebt Planned Notifications: <siapa diberi tahu tentang apa> di use case yang prototipenya menampilkan notifikasi, dengan bukti berkas dan baris; gateway effect ditulis agent yang membangun use case itu.) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] The decision goes in a new section appended at the end of TEMUAN.md, numbered with the next free number when the ticket merges (renumbered on rebase if a sibling landed first).
  Why: TEMUAN.md sections are numbered in order (last is 23) and several tickets of this batch append one; the merge queue settles order
  If wrong: Renumber the section
- A2 [unseen] The rule is a new GW rule (GW-18) in docs/konsep/gateway.md with a cross-reference line in docs/konsep/use-case.md, its example a docs/ code block that is an excerpt of a real file or a whole file at a new path, and a row in docs/README.md and REVIEW_CHECKLIST.md.
  Why: GW-17 defines kind effect; lessons require docs code blocks to be excerpts or whole files
  If wrong: Move the rule

## Decisions
- Lane standard: rule text, skill and modeler only; a lower lane is the owner's call (k2 refused light without the owner's word)
- No blocker: rule text only; runs beside the first wave
- Explorer paths in this ticket's text (explorer/...) mean packages/explorer/... once 261204104801 has landed; this ticket waits for it
- 2026-12-04 moved to todo: Owner approved wave 1 (2026-12-04)
