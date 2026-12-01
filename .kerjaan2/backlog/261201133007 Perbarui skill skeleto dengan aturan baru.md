---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133002, 261201211206, 261201211207, 261201133003, 261201133006, 261201133005]
related: []
touches: [skills/skeleto/SKILL.md, skills/skeleto/scripts/install.sh, test/skill.test.ts, README.md]
created: 2026-12-01 13:30
---

## Background

Aturan praktik berubah (tiket 261201133002) dan sebagian ditegakkan mesin di explorer. Pemilik: bagian yang bisa mekanis ditegakkan mekanis, sisanya dalam skill standar Skeleto (TEMUAN.md bagian 21, butir 14).

## Request

Skill `skeleto` diperbarui supaya sesi AI yang membangun aplikasi mengikuti aturan baru: urutan wawancara sampai mockup dan kerangka, penanda JSON, `@Entity`/`@State`/`@Ref`, judul baris pertama, celah dan keputusan di kode, id dari alat, serta kapan menjalankan `check`; juga `@State` (fase, waktu, `derivedFrom`), tipe nilai bernama, aktor sebagai nama yang dibaca manusia, dan `// Step:` di dalam use case. Skill hanya memuat yang tidak bisa dijaga mesin.

## Done when

- [ ] Sesi AI yang memakai skill menulis penanda dan komentar dalam bentuk baru tanpa diarahkan lagi.
- [ ] Skill tidak mengulang aturan yang sudah dijaga `check`; ia menyebut perintahnya.
- [ ] Skill ada di `skills/` di samping lokasi skill yang sudah ada dan dirujuk dari README.
- [ ] Isi skill tidak bertentangan dengan `docs/` dan checklist.

## Out of scope

Skill Scenario Explorer (tidak ada).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] Update the existing skills/skeleto/SKILL.md, or add a second skill beside it? The title says update, Done-when line 3 says 'beside'. Recommended: update the existing one; one skill.
- Q2 [blocking] Done-when line 1 ('an AI session writes the new forms without being told') cannot be checked by a worker. Recommended: replace with an (owner) line: a fresh session given only the skill and a three-sentence brief produces a small app that passes check. Agree?
- Q3 [blocking] Should scripts/install.sh also install the explorer into the application, so check and id can run there? Recommended: yes, packed into ./vendor like the core.

## Decisions
- Lane standard: last of the main chain; also waits for the id tool (261201133006) because the skill names its command
