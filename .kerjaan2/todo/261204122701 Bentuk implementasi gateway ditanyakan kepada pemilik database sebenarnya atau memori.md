---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261204091904, 261204091908]
touches: [docs/proses/pengembangan.md, docs/konsep/gateway.md, docs/README.md, REVIEW_CHECKLIST.md, skills/skeleto/SKILL.md, TEMUAN.md]
created: 2026-12-04 12:27
---

## Background

Aturan DEV-23 (keputusan pemilik, 2026-12-04, tiket 261204091904) menyalin data contoh prototipe menjadi seed **gateway memori**, dan GW-14 membolehkan gateway dummy di memori selama pengembangan. Saat menyetujui kalimat DEV-22 dan DEV-23, pemilik menambahkan (2026-12-04): "Saya juga ingin, bentuk implementasi pada gateway bisa ditanyakan kepada user. Bisa jadi user langsung ingin implementasi dengan database sebenarnya atau bisa juga memory database." Sekarang aturan dan skill menganggap gateway memori sebagai satu-satunya jalan awal.

Keputusan pemilik (2026-12-04), kapan ditanyakan: "saya setuju (a)": **sekali per aplikasi**, sebelum gateway pertama dibangun; jawabannya berlaku untuk semua entity, dan pemilik boleh menyebut pengecualian untuk entity tertentu, yang dicatat agent.

Keputusan pemilik (2026-12-04), seed bila jawabannya database sungguhan: "Saya setuju.": konstanta seed (bentuk dan aturan asal-usul sama dengan DEV-23) ditulis di berkas gateway teknologi itu sendiri, dan dimasukkan ke database oleh satu langkah pengisian data yang hanya dijalankan untuk pengembangan dan tes, tidak pernah di produksi.

## Request

Sebelum gateway sebuah entity dibangun, agent menanyakan kepada pemilik bentuk implementasinya: database sebenarnya atau memori. Jawabannya menentukan apa yang dibangun, dan seed dari prototipe tetap dipakai pada bentuk apa pun.

## Done when

- [ ] (owner) Kalimat aturan baru disetujui pemilik: pertanyaan diajukan sekali per aplikasi dengan pengecualian per entity, dan apa yang dibangun untuk setiap jawaban.
- [ ] Aturan tertulis di dokumen praktik bersama DEV-23 dan GW-14, termasuk bagaimana seed dari prototipe dipakai bila jawabannya database sebenarnya.
- [ ] Skill `skeleto` menanyakan bentuk itu kepada pemilik sebelum membangun gateway, dan tidak menganggap memori sebagai satu-satunya pilihan.
- [ ] Keputusan tercatat di TEMUAN.md.

## Out of scope

Memilih teknologi database tertentu; membangun gateway database.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] When does the agent ask the owner 'real database or memory'? Options: (a) once per application, before the first gateway is built, with the answer applying to every entity; (b) once per area; (c) once per entity. Recommended: (a), with a later per-entity exception allowed as a new decision, so the owner is asked once and the answer is easy to find.
  ~~→ saya setuju (a): sekali per aplikasi, sebelum gateway pertama dibangun; pengecualian per entity boleh disebut dan dicatat agent. (owner, 2026-12-04)~~ changed below
  → changed: saya setuju (a): sekali per aplikasi, sebelum gateway pertama dibangun; jawabannya berlaku untuk semua entity, dan pemilik boleh menyebut pengecualian untuk entity tertentu, yang dicatat agent (owner, 2026-12-04) (owner, 2026-12-04)
- Q2 [answered] What is built for each answer? Recommended: the memory implementation (src/gateway/memory/<entity snake>.ts, seeded per DEV-23) is always built, because unit tests run on it; when the answer is 'real database' a second implementation in src/gateway/<technology>/<entity snake>.ts is built behind the same contract (GW-14) and main.ts wires that one. Alternative: build only the one implementation the owner names.
  → Saya setuju dengan saranmu (gateway memori selalu dibuat untuk tes use case; bila jawabannya database, dibuat juga gateway di src/gateway/<teknologi>/<entity snake>.ts dengan kontrak yang sama, dan main.ts memakainya) (owner, 2026-12-04)
- Q3 [answered] With a real database, how is the prototype seed used? Recommended: the same named seed constant of DEV-23 is loaded into the database by an explicit seed step the developer runs (never automatically at startup, never in production). Alternatives: loaded at startup when the database is empty; not used with a real database.
  ~~→ Saya setuju: konstanta seed di berkas gateway teknologi itu sendiri, dimasukkan oleh langkah pengisian data khusus pengembangan dan tes, tidak pernah di produksi. (owner, 2026-12-04)~~ changed below
  → changed: Saya setuju.: konstanta seed (bentuk dan aturan asal-usul sama dengan DEV-23) ditulis di berkas gateway teknologi itu sendiri, dan dimasukkan ke database oleh satu langkah pengisian data yang hanya dijalankan untuk pengembangan dan tes, tidak pernah di produksi (owner, 2026-12-04) (owner, 2026-12-04)
- Q4 [answered] Where is the owner's answer recorded in code so the next agent does not ask again? Recommended: a '// Decision <id> (owner): Gateway implementation: real database or memory? => <answer>' (UTG-6) in src/config.ts, where the connection lives. Alternative: in each area file (261204091901).
  → setuju (satu baris // Decision <id> di src/config.ts; agent membacanya sebelum membangun gateway dan hanya bertanya bila belum ada) (owner, 2026-12-04)

## Decisions
- Lane standard: rule text and skill; overlaps DEV-23/GW-14 text with 125801 and the skill with 06, 092303, 125801; merge queue settles it, no blocker
- 2026-12-04 moved to todo: Owner answered all questions; wave 2 (2026-12-04)
